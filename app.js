import { ports, planVoyage } from './routes.js';

const $ = (id) => document.getElementById(id);
const storageKey = 'sail-charts-voyages';
let currentVoyage;
let map;
let routeLayer;
let toastTimer;
let savedVoyages = [];

function notify(message) {
  $('toast').textContent = message;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 4200);
}

function validSavedVoyage(value) {
  return value && typeof value === 'object' && ports.some((port) => port.id === value.origin) &&
    ports.some((port) => port.id === value.destination) && value.origin !== value.destination &&
    Number.isFinite(value.speed) && value.speed >= 2 && value.speed <= 15 &&
    Number.isFinite(value.maxHours) && value.maxHours >= 4 && value.maxHours <= 12;
}

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (!Array.isArray(stored) || !stored.every(validSavedVoyage)) throw new Error('Invalid saved voyage data');
  savedVoyages = stored;
} catch (error) {
  console.error('Unable to read saved voyages:', error);
  notify('Saved voyages could not be loaded on this device.');
}

const fieldNames = { origin: 'departure', destination: 'destination' };
const selectedPorts = { origin: null, destination: null };
const fold = (text) => [...text].map((char) => char.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()).join('');
const portLabel = (port) => `${port.name}, ${port.country}`;

function setPort(field, id) {
  const port = ports.find((candidate) => candidate.id === id) ?? null;
  selectedPorts[field] = port;
  $(field).value = port ? portLabel(port) : '';
  $(field).removeAttribute('aria-invalid');
}

function suggestions(query) {
  const q = fold(query.trim());
  if (!q) return ports.map((port) => ({ port, start: -1 }));
  const ranked = [];
  for (const port of ports) {
    const name = fold(port.name);
    const start = name.indexOf(q);
    let rank;
    if (name === q) rank = -1;
    else if (start === 0) rank = 0;
    else if (start > 0 && /[\s'-]/.test(name[start - 1])) rank = 1;
    else if (start > 0) rank = 2;
    else if (fold(port.country).startsWith(q)) rank = 3;
    else continue;
    ranked.push({ port, start, rank });
  }
  return ranked.sort((a, b) => a.rank - b.rank || a.port.name.localeCompare(b.port.name)).slice(0, 8);
}

function setupCombobox(field) {
  const input = $(field);
  const list = $(`${field}-list`);
  let results = [];
  let active = -1;

  const close = () => {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    active = -1;
  };
  const highlight = (index) => {
    active = index;
    [...list.children].forEach((item, i) => item.setAttribute('aria-selected', String(i === index)));
    if (index >= 0) {
      input.setAttribute('aria-activedescendant', `${field}-option-${index}`);
      list.children[index].scrollIntoView({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  };
  const choose = (index) => {
    setPort(field, results[index].port.id);
    close();
    $('form-error').hidden = true;
  };
  const open = (query) => {
    results = suggestions(query);
    list.replaceChildren();
    if (!results.length) {
      const empty = document.createElement('li');
      empty.className = 'combo-empty';
      empty.textContent = `No coastal cities match “${query.trim()}”`;
      list.append(empty);
    }
    results.forEach(({ port, start }, index) => {
      const item = document.createElement('li');
      item.id = `${field}-option-${index}`;
      item.setAttribute('role', 'option');
      const name = document.createElement('span');
      const length = fold(query.trim()).length;
      if (start >= 0) {
        const mark = document.createElement('mark');
        mark.textContent = port.name.slice(start, start + length);
        name.append(port.name.slice(0, start), mark, port.name.slice(start + length));
      } else name.textContent = port.name;
      const country = document.createElement('small');
      country.textContent = port.country;
      item.append(name, country);
      // mousedown keeps focus in the input so blur doesn't close the list before the click lands.
      item.addEventListener('mousedown', (event) => { event.preventDefault(); choose(index); });
      list.append(item);
    });
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    highlight(results.length && query.trim() ? 0 : -1);
  };

  input.addEventListener('focus', () => {
    input.select();
    open(selectedPorts[field] && input.value === portLabel(selectedPorts[field]) ? '' : input.value);
  });
  input.addEventListener('input', () => {
    selectedPorts[field] = null;
    open(input.value);
  });
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (list.hidden) return open(input.value);
      if (!results.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      highlight((active + step + results.length) % results.length);
    } else if (event.key === 'Enter' && !list.hidden && active >= 0) {
      event.preventDefault();
      choose(active);
    } else if (event.key === 'Escape' && !list.hidden) {
      event.preventDefault();
      close();
    }
  });
  input.addEventListener('blur', () => {
    close();
    if (selectedPorts[field]) return;
    const typed = fold(input.value.trim());
    const match = ports.find((port) => fold(port.name) === typed || fold(portLabel(port)) === typed);
    if (match) setPort(field, match.id);
    else if (typed) input.setAttribute('aria-invalid', 'true');
  });
}

setupCombobox('origin');
setupCombobox('destination');
setPort('origin', 'barcelona');
setPort('destination', 'marseille');
$('saved-count').textContent = savedVoyages.length;

function formatTime(hours) {
  const minutes = Math.round(hours * 60);
  if (minutes >= 48 * 60) return `${Math.floor(minutes / 1440)}d ${Math.round((minutes % 1440) / 60)}h`;
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, '0')}m`;
}

function initializeMap() {
  if (!globalThis.L) {
    $('map-error').hidden = false;
    return;
  }
  map = L.map('map', { zoomControl: false, scrollWheelZoom: false, attributionControl: true });
  const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 18,
  }).addTo(map);
  let tileFailureShown = false;
  tiles.on('tileerror', () => {
    if (!tileFailureShown) {
      $('map-error').hidden = false;
      tileFailureShown = true;
    }
  });
  tiles.on('load', () => {
    if (!tileFailureShown) $('map-error').hidden = true;
  });
  L.control.zoom({ position: 'topright' }).addTo(map);
  routeLayer = L.layerGroup().addTo(map);
}

function renderMap(voyage) {
  if (!map) return;
  routeLayer.clearLayers();
  L.polyline(voyage.path, { color: '#fff', weight: 7, opacity: 0.9 }).addTo(routeLayer);
  L.polyline(voyage.path, { color: '#27877c', weight: 3, dashArray: '7 7' }).addTo(routeLayer);
  const stops = [voyage.origin, ...voyage.legs.map((leg) => leg.to)];
  stops.forEach((port, index) => {
    const endpoint = index === 0 || index === stops.length - 1;
    const marker = L.marker(voyage.stopPoints[index], {
      title: `${port.name}${endpoint ? '' : `, potential stop ${index}`}`,
      alt: port.name,
      icon: L.divIcon({
        className: 'port-marker-wrap',
        html: `<span class="port-marker ${endpoint ? 'endpoint' : ''}">${endpoint ? (index === 0 ? '◭' : '⚑') : index}</span>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      }),
    }).addTo(routeLayer);
    const label = document.createElement('span');
    label.textContent = port.name;
    marker.bindTooltip(label, { permanent: endpoint || stops.length <= 6, direction: index % 2 === 0 ? 'bottom' : 'top', className: 'port-label', offset: [0, endpoint ? 15 : 10] });
    const popup = document.createElement('strong');
    popup.textContent = `${port.name}, ${port.country}`;
    marker.bindPopup(popup);
  });
  map.fitBounds(L.latLngBounds(voyage.path), { paddingTopLeft: [55, 100], paddingBottomRight: [65, 145], maxZoom: 8 });
}

function renderVoyage(voyage) {
  currentVoyage = voyage;
  $('map-route').textContent = `${voyage.origin.name} → ${voyage.destination.name}`;
  const stops = voyage.legs.length - 1;
  $('map-description').textContent = `${stops} potential stop${stops === 1 ? '' : 's'} along your way`;
  $('route-badge').textContent = voyage.legs.some((leg) => leg.days > 1) ? 'OCEAN CROSSING' : 'COASTAL ROUTE';
  $('total-distance').textContent = Math.round(voyage.distance).toLocaleString();
  $('total-time').textContent = formatTime(voyage.hours);
  $('speed-summary').textContent = `At an average of ${voyage.speed} knots`;
  $('total-stops').textContent = stops;
  $('total-days').textContent = `${voyage.days} ${voyage.days === 1 ? 'day' : 'days'}`;
  $('hours-summary').textContent = `Targeting up to ${voyage.maxHours} hours per day`;
  const longLegs = voyage.legs.filter((leg) => leg.exceedsLimit);
  $('route-warning').hidden = longLegs.length === 0;
  $('route-warning').textContent = longLegs.length ? `Daily limit exceeded: ${longLegs.map((leg) => `${leg.from.name} to ${leg.to.name} (${formatTime(leg.hours)})`).join('; ')}. No harbor in our network lies along these legs.` : '';
  $('itinerary').replaceChildren();
  const departure = document.createElement('article');
  departure.className = 'stop-card departure-card';
  departure.innerHTML = '<span class="stop-number departure">◭</span><span class="stop-type">CAST OFF</span><h4></h4><span class="stop-country"></span><div class="leg-detail"><span>Your journey starts here</span><span>↗</span></div>';
  departure.querySelector('h4').textContent = voyage.origin.name;
  departure.querySelector('.stop-country').textContent = voyage.origin.country;
  $('itinerary').append(departure);
  let day = 1;
  voyage.legs.forEach((leg, index) => {
    const days = leg.days === 1 ? `Day ${day}` : `Days ${day}–${day + leg.days - 1}`;
    day += leg.days;
    const final = index === voyage.legs.length - 1;
    const card = document.createElement('article');
    card.className = `stop-card ${final ? 'arrival-card' : ''} ${leg.exceedsLimit ? 'long-leg' : ''}`;
    card.innerHTML = `<span class="stop-number">${final ? '⚑' : String(index + 1).padStart(2, '0')}</span><span class="stop-type">${final ? 'YOUR DESTINATION' : 'OVERNIGHT REST'}</span><h4></h4><span class="stop-country"></span><div class="leg-detail"><span></span><span></span></div>`;
    card.querySelector('h4').textContent = leg.to.name;
    card.querySelector('.stop-country').textContent = leg.to.country;
    card.querySelector('.leg-detail span').textContent = `${Math.round(leg.distance)} nm · ${formatTime(leg.hours)}`;
    card.querySelector('.leg-detail span:last-child').textContent = leg.exceedsLimit ? `⚠ ${days}` : days;
    card.setAttribute('aria-label', `${days}: ${leg.from.name} to ${leg.to.name}, ${formatTime(leg.hours)}${leg.exceedsLimit ? ', exceeds daily limit' : ''}`);
    $('itinerary').append(card);
  });
  $('save').innerHTML = '<span>▱</span> Save voyage';
  renderMap(voyage);
}

function calculate() {
  try {
    for (const field of ['origin', 'destination']) {
      if (!selectedPorts[field]) {
        $(field).setAttribute('aria-invalid', 'true');
        throw new Error(`Choose a ${fieldNames[field]} city from the suggestions.`);
      }
    }
    const voyage = planVoyage(selectedPorts.origin.id, selectedPorts.destination.id, Number($('speed').value), Number($('hours').value));
    $('form-error').hidden = true;
    renderVoyage(voyage);
  } catch (error) {
    console.error('Unable to plan voyage:', error);
    $('form-error').textContent = error.message;
    $('form-error').hidden = false;
  }
}

$('route-form').addEventListener('submit', (event) => { event.preventDefault(); calculate(); });
$('hours').addEventListener('input', () => { $('hours-value').textContent = $('hours').value; });
$('swap').addEventListener('click', () => {
  const previous = selectedPorts.origin?.id;
  setPort('origin', selectedPorts.destination?.id);
  setPort('destination', previous);
  calculate();
});
for (const id of ['guide-nav', 'guide-top']) $(id).addEventListener('click', () => $('guide-dialog').showModal());
document.querySelectorAll('.close-dialog').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelectorAll('dialog').forEach((dialog) => dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
}));
$('planner-nav').addEventListener('click', () => { $('origin').focus(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

function persistVoyages(next) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
    savedVoyages = next;
    $('saved-count').textContent = next.length;
    return true;
  } catch (error) {
    console.error('Unable to save voyages:', error);
    notify('Could not save on this device. Check browser storage permissions.');
    return false;
  }
}

$('save').addEventListener('click', () => {
  const record = { origin: currentVoyage.origin.id, destination: currentVoyage.destination.id, speed: currentVoyage.speed, maxHours: currentVoyage.maxHours };
  if (savedVoyages.some((saved) => Object.keys(record).every((key) => saved[key] === record[key]))) {
    notify('This voyage is already saved.');
    return;
  }
  if (persistVoyages([...savedVoyages, record])) {
    $('save').innerHTML = '<span>✓</span> Voyage saved';
    notify('Voyage saved.');
  }
});

function renderSaved() {
  $('saved-list').replaceChildren();
  if (!savedVoyages.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'No voyages yet. Chart a course and save your first voyage for it to be stored here.';
    $('saved-list').append(empty);
  }
  savedVoyages.forEach((saved, index) => {
    const voyage = planVoyage(saved.origin, saved.destination, saved.speed, saved.maxHours);
    const row = document.createElement('div');
    row.className = 'saved-row';
    const open = document.createElement('button');
    open.className = 'saved-open';
    const title = document.createElement('strong');
    title.textContent = `${voyage.origin.name} → ${voyage.destination.name}`;
    const detail = document.createElement('span');
    detail.textContent = `${Math.round(voyage.distance)} nm · ${saved.speed} knots · ${saved.maxHours} hrs/day`;
    open.append(title, detail);
    open.addEventListener('click', () => {
      setPort('origin', saved.origin);
      setPort('destination', saved.destination);
      $('speed').value = saved.speed;
      $('hours').value = saved.maxHours;
      $('hours-value').textContent = saved.maxHours;
      calculate();
      $('saved-dialog').close();
      notify('Saved voyage loaded.');
    });
    const remove = document.createElement('button');
    remove.className = 'remove-saved';
    remove.textContent = '×';
    remove.setAttribute('aria-label', `Delete ${voyage.origin.name} to ${voyage.destination.name}`);
    remove.addEventListener('click', () => {
      if (persistVoyages(savedVoyages.filter((_, i) => i !== index))) renderSaved();
    });
    row.append(open, remove);
    $('saved-list').append(row);
  });
}
$('saved-nav').addEventListener('click', () => { renderSaved(); $('saved-dialog').showModal(); });
initializeMap();
calculate();
