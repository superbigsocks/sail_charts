// Coastline ports are ordered along one continuous shore. `via` holds offshore waypoints toward the next port;
// they sketch a coastal corridor, not surveyed navigation tracks.
export const coastline = [
  { id: 'a-coruna', name: 'A Coruña', country: 'Spain', lat: 43.37, lon: -8.40, via: [[43.42, -8.50], [43.38, -8.75]] },
  { id: 'malpica', name: 'Malpica', country: 'Spain', lat: 43.32, lon: -8.81, via: [[43.30, -9.00], [43.20, -9.28], [43.13, -9.25]] },
  { id: 'camarinas', name: 'Camariñas', country: 'Spain', lat: 43.13, lon: -9.18, via: [[43.05, -9.33], [42.88, -9.33], [42.76, -9.15]] },
  { id: 'muros', name: 'Muros', country: 'Spain', lat: 42.78, lon: -9.06, via: [[42.70, -9.12], [42.45, -9.05], [42.27, -8.87]] },
  { id: 'vigo', name: 'Vigo', country: 'Spain', lat: 42.24, lon: -8.73, via: [[42.27, -8.87], [42.20, -8.95], [41.90, -8.95], [41.69, -8.88]] },
  { id: 'viana-do-castelo', name: 'Viana do Castelo', country: 'Portugal', lat: 41.69, lon: -8.84, via: [[41.45, -8.85], [41.19, -8.74]] },
  { id: 'porto', name: 'Porto', country: 'Portugal', lat: 41.18, lon: -8.70, via: [[40.90, -8.72], [40.64, -8.78]] },
  { id: 'aveiro', name: 'Aveiro', country: 'Portugal', lat: 40.64, lon: -8.75, via: [[40.40, -8.85], [40.15, -8.90]] },
  { id: 'figueira-da-foz', name: 'Figueira da Foz', country: 'Portugal', lat: 40.15, lon: -8.87, via: [[39.85, -9.00], [39.60, -9.12]] },
  { id: 'nazare', name: 'Nazaré', country: 'Portugal', lat: 39.59, lon: -9.08, via: [[39.45, -9.28], [39.38, -9.45], [39.33, -9.40]] },
  { id: 'peniche', name: 'Peniche', country: 'Portugal', lat: 39.35, lon: -9.37, via: [[39.20, -9.45], [38.95, -9.48], [38.78, -9.55], [38.68, -9.45]] },
  { id: 'cascais', name: 'Cascais', country: 'Portugal', lat: 38.69, lon: -9.42, via: [[38.67, -9.35], [38.68, -9.25]] },
  { id: 'lisbon', name: 'Lisbon', country: 'Portugal', lat: 38.70, lon: -9.16, via: [[38.68, -9.25], [38.62, -9.30], [38.42, -9.26], [38.40, -9.18], [38.43, -9.11]] },
  { id: 'sesimbra', name: 'Sesimbra', country: 'Portugal', lat: 38.44, lon: -9.10, via: [[38.40, -9.05], [38.20, -8.90], [37.95, -8.90]] },
  { id: 'sines', name: 'Sines', country: 'Portugal', lat: 37.95, lon: -8.87, via: [[37.85, -8.85], [37.72, -8.83]] },
  { id: 'vila-nova-de-milfontes', name: 'Vila Nova de Milfontes', country: 'Portugal', lat: 37.72, lon: -8.79, via: [[37.50, -8.88], [37.29, -8.91]] },
  { id: 'arrifana', name: 'Arrifana', country: 'Portugal', lat: 37.29, lon: -8.87, via: [[37.05, -9.05], [36.98, -9.02], [36.99, -8.95]] },
  { id: 'sagres', name: 'Sagres', country: 'Portugal', lat: 37.00, lon: -8.94, via: [[37.00, -8.85], [37.05, -8.70]] },
  { id: 'lagos', name: 'Lagos', country: 'Portugal', lat: 37.10, lon: -8.67, via: [[37.08, -8.60]] },
  { id: 'portimao', name: 'Portimão', country: 'Portugal', lat: 37.12, lon: -8.53, via: [[37.08, -8.40], [37.06, -8.20]] },
  { id: 'vilamoura', name: 'Vilamoura', country: 'Portugal', lat: 37.07, lon: -8.12, via: [[36.94, -7.90], [37.05, -7.60], [37.15, -7.42]] },
  { id: 'vila-real-de-santo-antonio', name: 'Vila Real de Santo António', country: 'Portugal', lat: 37.18, lon: -7.41, via: [[37.13, -7.30], [37.10, -7.00]] },
  { id: 'mazagon', name: 'Mazagón', country: 'Spain', lat: 37.13, lon: -6.83, via: [[37.05, -6.85], [36.85, -6.55], [36.74, -6.47]] },
  { id: 'chipiona', name: 'Chipiona', country: 'Spain', lat: 36.74, lon: -6.43, via: [[36.65, -6.45], [36.55, -6.33]] },
  { id: 'cadiz', name: 'Cádiz', country: 'Spain', lat: 36.53, lon: -6.29, via: [[36.50, -6.35], [36.35, -6.25], [36.16, -6.06], [36.16, -5.93]] },
  { id: 'barbate', name: 'Barbate', country: 'Spain', lat: 36.18, lon: -5.92, via: [[36.12, -6.00], [36.00, -5.85], [35.98, -5.65]] },
  { id: 'tarifa', name: 'Tarifa', country: 'Spain', lat: 36.01, lon: -5.60, via: [[36.00, -5.55], [36.05, -5.42], [36.12, -5.38]] },
  { id: 'gibraltar', name: 'Gibraltar', country: 'Gibraltar', lat: 36.15, lon: -5.36, via: [[36.12, -5.38], [36.08, -5.34], [36.15, -5.31], [36.40, -5.13]] },
  { id: 'estepona', name: 'Estepona', country: 'Spain', lat: 36.42, lon: -5.16, via: [[36.44, -5.05]] },
  { id: 'marbella', name: 'Marbella', country: 'Spain', lat: 36.50, lon: -4.89, via: [[36.48, -4.75], [36.52, -4.60], [36.58, -4.48], [36.69, -4.40]] },
  { id: 'malaga', name: 'Málaga', country: 'Spain', lat: 36.71, lon: -4.42, via: [[36.69, -4.25]] },
  { id: 'caleta-de-velez', name: 'Caleta de Vélez', country: 'Spain', lat: 36.75, lon: -4.07, via: [[36.71, -3.90], [36.70, -3.70]] },
  { id: 'motril', name: 'Motril', country: 'Spain', lat: 36.72, lon: -3.52, via: [[36.69, -3.30], [36.68, -3.00]] },
  { id: 'almerimar', name: 'Almerimar', country: 'Spain', lat: 36.70, lon: -2.80, via: [[36.66, -2.72], [36.75, -2.56], [36.82, -2.47]] },
  { id: 'almeria', name: 'Almería', country: 'Spain', lat: 36.83, lon: -2.47, via: [[36.78, -2.30], [36.70, -2.20]] },
  { id: 'san-jose', name: 'San José', country: 'Spain', lat: 36.76, lon: -2.11, via: [[36.75, -2.08], [36.88, -1.92], [37.00, -1.85]] },
  { id: 'garrucha', name: 'Garrucha', country: 'Spain', lat: 37.18, lon: -1.82, via: [[37.25, -1.72], [37.38, -1.57]] },
  { id: 'aguilas', name: 'Águilas', country: 'Spain', lat: 37.40, lon: -1.58, via: [[37.38, -1.45], [37.50, -1.20], [37.52, -1.05], [37.57, -0.98]] },
  { id: 'cartagena', name: 'Cartagena', country: 'Spain', lat: 37.59, lon: -0.98, via: [[37.56, -0.95], [37.58, -0.75], [37.63, -0.65], [37.75, -0.68], [37.95, -0.66]] },
  { id: 'torrevieja', name: 'Torrevieja', country: 'Spain', lat: 37.97, lon: -0.68, via: [[38.10, -0.55], [38.15, -0.43], [38.30, -0.43]] },
  { id: 'alicante', name: 'Alicante', country: 'Spain', lat: 38.34, lon: -0.48, via: [[38.36, -0.38], [38.48, -0.20], [38.51, -0.07], [38.56, -0.02]] },
  { id: 'altea', name: 'Altea', country: 'Spain', lat: 38.59, lon: -0.04, via: [[38.61, 0.10], [38.68, 0.25], [38.75, 0.27], [38.82, 0.23], [38.85, 0.13]] },
  { id: 'denia', name: 'Dénia', country: 'Spain', lat: 38.84, lon: 0.11, via: [[38.95, 0.05], [39.20, -0.15], [39.43, -0.30]] },
  { id: 'valencia', name: 'Valencia', country: 'Spain', lat: 39.45, lon: -0.32, via: [[39.60, -0.15], [39.85, 0.05], [39.96, 0.03]] },
  { id: 'castellon', name: 'Castellón', country: 'Spain', lat: 39.97, lon: 0.02, via: [[40.08, 0.20], [40.25, 0.33]] },
  { id: 'benicarlo', name: 'Benicarló', country: 'Spain', lat: 40.41, lon: 0.43, via: [[40.45, 0.55], [40.55, 0.75], [40.70, 0.95], [40.82, 0.88]] },
  { id: 'l-ametlla-de-mar', name: "L'Ametlla de Mar", country: 'Spain', lat: 40.88, lon: 0.80, via: [[40.95, 0.95], [41.03, 1.18]] },
  { id: 'tarragona', name: 'Tarragona', country: 'Spain', lat: 41.10, lon: 1.24, via: [[41.10, 1.40], [41.17, 1.65]] },
  { id: 'vilanova-i-la-geltru', name: 'Vilanova i la Geltrú', country: 'Spain', lat: 41.21, lon: 1.73, via: [[41.20, 1.90], [41.27, 2.15], [41.36, 2.22]] },
  { id: 'barcelona', name: 'Barcelona', country: 'Spain', lat: 41.37, lon: 2.20, via: [] },
  { id: 'mataro', name: 'Mataró', country: 'Spain', lat: 41.53, lon: 2.45, via: [[41.62, 2.84]] },
  { id: 'palamos', name: 'Palamós', country: 'Spain', lat: 41.84, lon: 3.13, via: [[41.85, 3.20], [41.97, 3.30], [42.10, 3.30], [42.25, 3.25]] },
  { id: 'roses', name: 'Roses', country: 'Spain', lat: 42.25, lon: 3.18, via: [[42.25, 3.32], [42.34, 3.34], [42.43, 3.23]] },
  { id: 'collioure', name: 'Collioure', country: 'France', lat: 42.52, lon: 3.09, via: [[42.80, 3.16]] },
  { id: 'port-leucate', name: 'Port Leucate', country: 'France', lat: 42.87, lon: 3.05, via: [[43.10, 3.28]] },
  { id: 'sete', name: 'Sète', country: 'France', lat: 43.39, lon: 3.71, via: [[43.44, 3.95]] },
  { id: 'le-grau-du-roi', name: 'Le Grau-du-Roi', country: 'France', lat: 43.52, lon: 4.13, via: [[43.35, 4.22], [43.30, 4.55], [43.30, 4.84]] },
  { id: 'port-saint-louis', name: 'Port-Saint-Louis', country: 'France', lat: 43.38, lon: 4.81, via: [[43.30, 4.84], [43.28, 5.04]] },
  { id: 'marseille', name: 'Marseille', country: 'France', lat: 43.28, lon: 5.35, via: [[43.13, 5.36], [43.10, 5.55], [43.04, 5.80]] },
  { id: 'toulon', name: 'Toulon', country: 'France', lat: 43.10, lon: 5.93, via: [[42.97, 6.02], [42.95, 6.22], [43.08, 6.33]] },
  { id: 'le-lavandou', name: 'Le Lavandou', country: 'France', lat: 43.14, lon: 6.37, via: [[43.08, 6.48], [43.18, 6.70]] },
  { id: 'saint-tropez', name: 'Saint-Tropez', country: 'France', lat: 43.26, lon: 6.64, via: [[43.33, 6.76], [43.42, 6.91]] },
  { id: 'cannes', name: 'Cannes', country: 'France', lat: 43.54, lon: 7.02, via: [[43.53, 7.15], [43.65, 7.27]] },
  { id: 'nice', name: 'Nice', country: 'France', lat: 43.69, lon: 7.29, via: [[43.69, 7.36]] },
  { id: 'monaco', name: 'Monaco', country: 'Monaco', lat: 43.73, lon: 7.43, via: [[43.76, 7.57]] },
  { id: 'sanremo', name: 'Sanremo', country: 'Italy', lat: 43.81, lon: 7.72, via: [[43.80, 7.78], [43.84, 7.93]] },
  { id: 'imperia', name: 'Imperia', country: 'Italy', lat: 43.88, lon: 8.03, via: [[43.94, 8.20], [44.05, 8.27], [44.15, 8.42], [44.28, 8.49]] },
  { id: 'savona', name: 'Savona', country: 'Italy', lat: 44.31, lon: 8.48, via: [[44.32, 8.74]] },
  { id: 'genoa', name: 'Genoa', country: 'Italy', lat: 44.39, lon: 8.92, via: [[44.36, 9.05], [44.29, 9.20], [44.30, 9.24]] },
  { id: 'santa-margherita-ligure', name: 'Santa Margherita Ligure', country: 'Italy', lat: 44.33, lon: 9.21, via: [[44.28, 9.33], [44.10, 9.60], [44.03, 9.88], [44.09, 9.86]] },
  { id: 'la-spezia', name: 'La Spezia', country: 'Italy', lat: 44.10, lon: 9.83, via: [[44.05, 9.90], [43.95, 10.10], [43.86, 10.22]] },
  { id: 'viareggio', name: 'Viareggio', country: 'Italy', lat: 43.86, lon: 10.24, via: [[43.70, 10.22], [43.56, 10.28]] },
  { id: 'livorno', name: 'Livorno', country: 'Italy', lat: 43.55, lon: 10.30, via: [[43.40, 10.35], [43.10, 10.45], [43.00, 10.44], [42.91, 10.50]] },
  { id: 'piombino', name: 'Piombino', country: 'Italy', lat: 42.93, lon: 10.53, via: [[42.78, 10.70], [42.76, 10.86]] },
  { id: 'castiglione-della-pescaia', name: 'Castiglione della Pescaia', country: 'Italy', lat: 42.76, lon: 10.88, via: [[42.65, 10.95], [42.50, 11.05], [42.45, 11.10]] },
  { id: 'porto-santo-stefano', name: 'Porto Santo Stefano', country: 'Italy', lat: 42.44, lon: 11.12, via: [[42.46, 11.08], [42.40, 11.07], [42.36, 11.12], [42.37, 11.20]] },
  { id: 'porto-ercole', name: 'Porto Ercole', country: 'Italy', lat: 42.40, lon: 11.21, via: [[42.30, 11.40], [42.15, 11.70], [42.09, 11.77]] },
  { id: 'civitavecchia', name: 'Civitavecchia', country: 'Italy', lat: 42.09, lon: 11.79, via: [[42.00, 11.92], [41.85, 12.15]] },
  { id: 'fiumicino', name: 'Fiumicino', country: 'Italy', lat: 41.77, lon: 12.22, via: [[41.65, 12.35], [41.45, 12.60]] },
  { id: 'anzio', name: 'Anzio', country: 'Italy', lat: 41.44, lon: 12.63, via: [[41.36, 12.75], [41.23, 13.00], [41.20, 13.06]] },
  { id: 'san-felice-circeo', name: 'San Felice Circeo', country: 'Italy', lat: 41.23, lon: 13.09, via: [[41.23, 13.25], [41.20, 13.55]] },
  { id: 'gaeta', name: 'Gaeta', country: 'Italy', lat: 41.21, lon: 13.57, via: [[41.10, 13.70], [40.85, 13.98], [40.77, 14.05], [40.77, 14.12]] },
  { id: 'pozzuoli', name: 'Pozzuoli', country: 'Italy', lat: 40.82, lon: 14.12, via: [[40.78, 14.17], [40.82, 14.24]] },
  { id: 'naples', name: 'Naples', country: 'Italy', lat: 40.84, lon: 14.25, via: [[40.75, 14.30]] },
  { id: 'sorrento', name: 'Sorrento', country: 'Italy', lat: 40.63, lon: 14.38, via: [[40.60, 14.33], [40.56, 14.32], [40.57, 14.40], [40.61, 14.55]] },
  { id: 'amalfi', name: 'Amalfi', country: 'Italy', lat: 40.63, lon: 14.60, via: [[40.64, 14.68]] },
  { id: 'salerno', name: 'Salerno', country: 'Italy', lat: 40.67, lon: 14.75 },
];

// Major ports around the world, joined to each other and to the coastline above by long-distance sea lanes.
const majorPorts = [
  { id: 'bilbao', name: 'Bilbao', country: 'Spain', lat: 43.36, lon: -3.05 },
  { id: 'brest', name: 'Brest', country: 'France', lat: 48.38, lon: -4.49 },
  { id: 'plymouth', name: 'Plymouth', country: 'United Kingdom', lat: 50.36, lon: -4.14 },
  { id: 'london', name: 'London', country: 'United Kingdom', lat: 51.50, lon: 0.05 },
  { id: 'dublin', name: 'Dublin', country: 'Ireland', lat: 53.35, lon: -6.20 },
  { id: 'reykjavik', name: 'Reykjavík', country: 'Iceland', lat: 64.15, lon: -21.95 },
  { id: 'rotterdam', name: 'Rotterdam', country: 'Netherlands', lat: 51.90, lon: 4.48 },
  { id: 'hamburg', name: 'Hamburg', country: 'Germany', lat: 53.54, lon: 9.97 },
  { id: 'copenhagen', name: 'Copenhagen', country: 'Denmark', lat: 55.69, lon: 12.60 },
  { id: 'oslo', name: 'Oslo', country: 'Norway', lat: 59.90, lon: 10.74 },
  { id: 'stockholm', name: 'Stockholm', country: 'Sweden', lat: 59.32, lon: 18.08 },
  { id: 'helsinki', name: 'Helsinki', country: 'Finland', lat: 60.15, lon: 24.95 },
  { id: 'palermo', name: 'Palermo', country: 'Italy', lat: 38.13, lon: 13.37 },
  { id: 'valletta', name: 'Valletta', country: 'Malta', lat: 35.90, lon: 14.52 },
  { id: 'venice', name: 'Venice', country: 'Italy', lat: 45.43, lon: 12.34 },
  { id: 'tunis', name: 'Tunis', country: 'Tunisia', lat: 36.81, lon: 10.31 },
  { id: 'algiers', name: 'Algiers', country: 'Algeria', lat: 36.77, lon: 3.07 },
  { id: 'athens', name: 'Athens (Piraeus)', country: 'Greece', lat: 37.94, lon: 23.63 },
  { id: 'istanbul', name: 'Istanbul', country: 'Türkiye', lat: 41.01, lon: 28.98 },
  { id: 'limassol', name: 'Limassol', country: 'Cyprus', lat: 34.65, lon: 33.04 },
  { id: 'alexandria', name: 'Alexandria', country: 'Egypt', lat: 31.20, lon: 29.88 },
  { id: 'port-said', name: 'Port Said', country: 'Egypt', lat: 31.26, lon: 32.31 },
  { id: 'casablanca', name: 'Casablanca', country: 'Morocco', lat: 33.61, lon: -7.61 },
  { id: 'las-palmas', name: 'Las Palmas', country: 'Spain', lat: 28.14, lon: -15.41 },
  { id: 'ponta-delgada', name: 'Ponta Delgada', country: 'Portugal', lat: 37.74, lon: -25.67 },
  { id: 'mindelo', name: 'Mindelo', country: 'Cape Verde', lat: 16.89, lon: -24.99 },
  { id: 'dakar', name: 'Dakar', country: 'Senegal', lat: 14.68, lon: -17.42 },
  { id: 'lagos-nigeria', name: 'Lagos', country: 'Nigeria', lat: 6.43, lon: 3.40 },
  { id: 'cape-town', name: 'Cape Town', country: 'South Africa', lat: -33.91, lon: 18.43 },
  { id: 'durban', name: 'Durban', country: 'South Africa', lat: -29.87, lon: 31.03 },
  { id: 'port-louis', name: 'Port Louis', country: 'Mauritius', lat: -20.16, lon: 57.50 },
  { id: 'mombasa', name: 'Mombasa', country: 'Kenya', lat: -4.06, lon: 39.67 },
  { id: 'djibouti', name: 'Djibouti', country: 'Djibouti', lat: 11.60, lon: 43.14 },
  { id: 'jeddah', name: 'Jeddah', country: 'Saudi Arabia', lat: 21.47, lon: 39.15 },
  { id: 'muscat', name: 'Muscat', country: 'Oman', lat: 23.63, lon: 58.57 },
  { id: 'dubai', name: 'Dubai', country: 'United Arab Emirates', lat: 25.27, lon: 55.27 },
  { id: 'mumbai', name: 'Mumbai', country: 'India', lat: 18.94, lon: 72.86 },
  { id: 'colombo', name: 'Colombo', country: 'Sri Lanka', lat: 6.95, lon: 79.84 },
  { id: 'chennai', name: 'Chennai', country: 'India', lat: 13.10, lon: 80.30 },
  { id: 'singapore', name: 'Singapore', country: 'Singapore', lat: 1.26, lon: 103.84 },
  { id: 'jakarta', name: 'Jakarta', country: 'Indonesia', lat: -6.10, lon: 106.88 },
  { id: 'hong-kong', name: 'Hong Kong', country: 'China', lat: 22.29, lon: 114.17 },
  { id: 'manila', name: 'Manila', country: 'Philippines', lat: 14.58, lon: 120.96 },
  { id: 'shanghai', name: 'Shanghai', country: 'China', lat: 31.23, lon: 121.50 },
  { id: 'busan', name: 'Busan', country: 'South Korea', lat: 35.10, lon: 129.04 },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', lat: 35.62, lon: 139.78 },
  { id: 'darwin', name: 'Darwin', country: 'Australia', lat: -12.47, lon: 130.85 },
  { id: 'perth', name: 'Perth (Fremantle)', country: 'Australia', lat: -32.05, lon: 115.74 },
  { id: 'melbourne', name: 'Melbourne', country: 'Australia', lat: -37.84, lon: 144.93 },
  { id: 'sydney', name: 'Sydney', country: 'Australia', lat: -33.86, lon: 151.21 },
  { id: 'auckland', name: 'Auckland', country: 'New Zealand', lat: -36.84, lon: 174.77 },
  { id: 'suva', name: 'Suva', country: 'Fiji', lat: -18.14, lon: 178.42 },
  { id: 'papeete', name: 'Papeete', country: 'French Polynesia', lat: -17.535, lon: -149.57 },
  { id: 'honolulu', name: 'Honolulu', country: 'United States', lat: 21.31, lon: -157.87 },
  { id: 'vancouver', name: 'Vancouver', country: 'Canada', lat: 49.29, lon: -123.11 },
  { id: 'san-francisco', name: 'San Francisco', country: 'United States', lat: 37.80, lon: -122.40 },
  { id: 'los-angeles', name: 'Los Angeles', country: 'United States', lat: 33.74, lon: -118.27 },
  { id: 'balboa', name: 'Panama City (Balboa)', country: 'Panama', lat: 8.95, lon: -79.56 },
  { id: 'colon', name: 'Colón', country: 'Panama', lat: 9.36, lon: -79.90 },
  { id: 'callao', name: 'Lima (Callao)', country: 'Peru', lat: -12.05, lon: -77.15 },
  { id: 'valparaiso', name: 'Valparaíso', country: 'Chile', lat: -33.03, lon: -71.63 },
  { id: 'punta-arenas', name: 'Punta Arenas', country: 'Chile', lat: -53.16, lon: -70.91 },
  { id: 'buenos-aires', name: 'Buenos Aires', country: 'Argentina', lat: -34.60, lon: -58.37 },
  { id: 'montevideo', name: 'Montevideo', country: 'Uruguay', lat: -34.90, lon: -56.21 },
  { id: 'rio-de-janeiro', name: 'Rio de Janeiro', country: 'Brazil', lat: -22.90, lon: -43.17 },
  { id: 'salvador', name: 'Salvador', country: 'Brazil', lat: -12.96, lon: -38.52 },
  { id: 'cartagena-colombia', name: 'Cartagena de Indias', country: 'Colombia', lat: 10.40, lon: -75.54 },
  { id: 'kingston', name: 'Kingston', country: 'Jamaica', lat: 17.97, lon: -76.79 },
  { id: 'havana', name: 'Havana', country: 'Cuba', lat: 23.14, lon: -82.36 },
  { id: 'san-juan', name: 'San Juan', country: 'Puerto Rico', lat: 18.47, lon: -66.11 },
  { id: 'bridgetown', name: 'Bridgetown', country: 'Barbados', lat: 13.10, lon: -59.62 },
  { id: 'miami', name: 'Miami', country: 'United States', lat: 25.77, lon: -80.17 },
  { id: 'bermuda', name: "St. George's", country: 'Bermuda', lat: 32.38, lon: -64.68 },
  { id: 'new-york', name: 'New York', country: 'United States', lat: 40.70, lon: -74.02 },
  { id: 'boston', name: 'Boston', country: 'United States', lat: 42.36, lon: -71.04 },
  { id: 'halifax', name: 'Halifax', country: 'Canada', lat: 44.65, lon: -63.57 },
];

export const ports = [...coastline, ...majorPorts];

// Shared approaches and straits, so lanes through the same channel stay identical.
const THAMES = [[51.46, 0.45], [51.48, 0.70], [51.50, 1.20]];
const ELBE = [[53.57, 9.75], [53.62, 9.55], [53.80, 9.38], [53.89, 9.10]];
const MESSINA = [[38.27, 15.64], [38.10, 15.62], [37.90, 15.50]];
const GIBRALTAR_WEST = [[36.05, -5.40], [35.95, -5.60], [35.88, -6.10]];
const SUEZ = [[31.00, 32.31], [30.60, 32.33], [30.30, 32.37], [29.90, 32.55], [29.50, 32.60], [28.40, 33.20], [27.75, 34.05], [27.30, 34.20]];
const BAB_EL_MANDEB = [[11.95, 43.55], [12.55, 43.35], [13.20, 43.05]];
const HORMUZ = [[25.00, 57.30], [26.00, 56.85], [26.60, 56.60], [26.45, 56.00], [25.40, 55.15]];
const MALACCA = [[1.20, 103.85], [1.15, 103.60], [1.30, 103.30], [2.40, 101.30], [5.50, 98.90], [6.20, 95.50]];
const SINGAPORE_EAST = [[1.20, 103.85], [1.22, 104.10], [1.30, 104.45]];
const PANAMA_CANAL = [[9.00, -79.60], [9.12, -79.69], [9.17, -79.85], [9.27, -79.92]];
const MAGELLAN = [[-53.25, -70.85], [-53.55, -70.75], [-53.85, -70.95], [-54.00, -71.35], [-53.80, -71.90], [-53.65, -72.30], [-53.55, -72.60], [-53.40, -72.95], [-53.15, -73.40], [-53.05, -73.60], [-52.85, -74.20], [-52.65, -74.70], [-52.45, -75.20]];
const TOKYO_BAY = [[35.50, 139.85], [35.20, 139.75], [34.85, 139.70]];
const OSUMI = [[30.92, 130.85], [30.95, 130.30]];
const HAURAKI = [[-36.80, 174.82], [-36.70, 175.00], [-36.40, 175.20], [-35.80, 175.30]];
const OAHU_SOUTH = [[21.29, -157.875], [21.24, -157.85], [21.20, -157.65]];
const PORT_PHILLIP = [[-38.00, 144.85], [-38.35, 144.65]];
const ROTTNEST = [[-32.06, 115.70], [-32.15, 115.50]];
const PORT_LOUIS_SOUTH = [[-20.13, 57.42], [-20.35, 57.25], [-20.60, 57.30]];
const GUARDAFUI = [[12.00, 45.00], [12.15, 51.00], [11.95, 51.75]];
const KATTEGAT = [[55.95, 12.65], [56.04, 12.65], [56.15, 12.55], [56.20, 12.40], [56.80, 11.90], [57.60, 11.30]];

// Each lane is [fromId, toId, offshore waypoints from `fromId` toward `toId`].
const lanes = [
  ['a-coruna', 'bilbao', [[43.55, -8.35], [43.90, -7.70], [43.80, -5.85], [43.55, -3.40]]],
  ['a-coruna', 'brest', [[43.55, -8.35], [44.50, -8.00], [47.60, -5.30], [48.25, -5.00], [48.32, -4.70]]],
  ['bilbao', 'brest', [[43.60, -3.10], [44.50, -3.50], [47.60, -5.30], [48.25, -5.00], [48.32, -4.70]]],
  ['brest', 'plymouth', [[48.32, -4.70], [48.40, -4.88], [48.65, -4.85], [50.25, -4.15]]],
  ['plymouth', 'london', [[50.25, -4.10], [50.10, -3.60], [50.42, -2.45], [50.50, -1.30], [50.65, 0.30], [50.85, 1.10], [51.05, 1.50], [51.35, 1.60], ...[...THAMES].reverse()]],
  ['london', 'rotterdam', [...THAMES, [51.95, 3.50], [51.98, 4.05]]],
  ['plymouth', 'dublin', [[50.25, -4.10], [49.85, -5.20], [50.00, -6.00], [52.00, -5.90], [53.20, -5.80], [53.34, -6.05]]],
  ['dublin', 'reykjavik', [[53.34, -6.05], [53.60, -5.90], [54.30, -5.30], [54.90, -5.40], [55.40, -6.00], [55.60, -6.60], [56.50, -9.00], [63.00, -21.50], [63.70, -23.20], [64.10, -23.00], [64.15, -22.20]]],
  ['rotterdam', 'hamburg', [[51.98, 4.05], [52.20, 4.10], [53.00, 4.40], [53.60, 5.00], [53.85, 7.00], [54.00, 7.90], [54.00, 8.20], [53.89, 8.75], ...[...ELBE].reverse()]],
  ['hamburg', 'copenhagen', [...ELBE, [54.00, 9.20], [54.30, 9.70], [54.37, 10.15], [54.45, 10.25], [54.55, 10.60], [54.58, 11.40], [54.47, 12.00], [54.90, 12.75], [55.30, 12.80], [55.55, 12.75]]],
  ['copenhagen', 'oslo', [...KATTEGAT, [58.30, 10.60], [59.00, 10.55], [59.30, 10.55], [59.60, 10.60], [59.80, 10.70]]],
  ['copenhagen', 'stockholm', [[55.55, 12.75], [55.30, 12.80], [55.20, 14.30], [55.50, 14.60], [56.00, 16.60], [57.40, 17.30], [58.60, 18.40], [59.20, 19.10], [59.30, 18.60]]],
  ['stockholm', 'helsinki', [[59.30, 18.60], [59.20, 19.10], [59.75, 20.00], [59.65, 23.00], [59.85, 24.50], [60.10, 24.95]]],
  ['salerno', 'palermo', [[40.40, 14.70], [39.00, 13.80], [38.25, 13.40]]],
  ['salerno', 'valletta', [[40.40, 14.70], [39.00, 15.60], ...MESSINA, [36.80, 15.30], [36.00, 14.65]]],
  ['palermo', 'tunis', [[38.25, 13.30], [38.30, 12.60], [38.10, 11.90], [37.30, 11.20], [37.05, 10.55]]],
  ['tunis', 'valletta', [[37.05, 10.55], [37.25, 11.20], [36.20, 14.20], [36.00, 14.60]]],
  ['tunis', 'algiers', [[37.05, 10.40], [37.30, 10.30], [37.42, 9.90], [37.45, 8.50], [37.40, 6.50], [36.95, 3.20]]],
  ['algiers', 'cartagena', [[36.85, 3.00], [37.40, -0.80]]],
  ['valletta', 'venice', [[36.00, 14.60], [37.60, 16.60], [39.40, 18.60], [40.20, 18.90], [41.40, 17.60], [42.05, 16.50], [43.50, 14.30], [44.90, 12.90], [45.42, 12.45]]],
  ['valletta', 'athens', [[36.00, 14.60], [36.10, 21.50], [35.98, 22.90], [36.05, 23.30], [36.60, 23.55], [37.40, 23.75], [37.85, 23.60]]],
  ['athens', 'istanbul', [[37.85, 23.60], [37.55, 24.05], [37.95, 24.60], [38.07, 24.65], [39.50, 25.50], [40.00, 26.05], [40.00, 26.15], [40.08, 26.33], [40.15, 26.40], [40.20, 26.42], [40.40, 26.70], [40.55, 27.00], [40.85, 27.60], [40.90, 28.70], [40.98, 28.98]]],
  ['athens', 'alexandria', [[37.85, 23.60], [37.55, 24.05], [37.20, 24.00], [36.20, 23.60], [35.75, 23.40], [34.80, 23.40], [31.40, 29.80]]],
  ['valletta', 'alexandria', [[35.85, 14.65], [31.40, 29.80]]],
  ['alexandria', 'port-said', [[31.35, 29.90], [31.60, 30.40], [31.65, 31.20], [31.75, 31.80], [31.35, 32.33]]],
  ['port-said', 'limassol', [[31.35, 32.33], [34.60, 33.15]]],
  ['port-said', 'jeddah', [...SUEZ, [21.45, 39.10]]],
  ['jeddah', 'djibouti', [[21.45, 39.10], [20.50, 38.80], [15.50, 41.70], [13.60, 42.45], ...[...BAB_EL_MANDEB].reverse(), [11.65, 43.20]]],
  ['djibouti', 'muscat', [[11.65, 43.20], [11.80, 43.70], [12.40, 45.00], [13.50, 52.00], [16.50, 56.00], [19.50, 59.50], [22.60, 60.10], [23.20, 59.40], [23.65, 58.60]]],
  ['djibouti', 'colombo', [[11.65, 43.20], [11.80, 43.70], ...GUARDAFUI, [6.50, 79.60], [6.95, 79.80]]],
  ['djibouti', 'mombasa', [[11.65, 43.20], [11.80, 43.70], ...GUARDAFUI, [10.00, 52.00], [2.00, 47.00], [-4.00, 40.00]]],
  ['muscat', 'dubai', [[23.75, 58.60], ...HORMUZ]],
  ['mumbai', 'dubai', [[18.85, 72.85], [18.70, 72.60], [22.60, 60.10], ...HORMUZ]],
  ['mumbai', 'muscat', [[18.85, 72.85], [18.70, 72.60], [22.60, 60.10], [23.20, 59.40], [23.65, 58.60]]],
  ['mumbai', 'colombo', [[18.85, 72.85], [18.60, 72.70], [15.00, 73.30], [9.50, 75.90], [7.80, 77.50], [7.50, 79.50], [6.95, 79.80]]],
  ['colombo', 'chennai', [[6.95, 79.80], [6.00, 80.00], [5.70, 81.00], [6.20, 82.00], [8.00, 82.10], [9.50, 81.50], [13.10, 80.35]]],
  ['colombo', 'singapore', [[6.95, 79.80], [6.00, 80.00], [5.60, 81.00], ...[...MALACCA].reverse()]],
  ['chennai', 'singapore', [[13.10, 80.35], [6.10, 93.50], ...[...MALACCA].reverse()]],
  ['singapore', 'jakarta', [...SINGAPORE_EAST, [1.30, 104.75], [0.50, 105.30], [-1.40, 106.90], [-3.50, 107.10], [-5.60, 107.00], [-6.05, 106.88]]],
  ['singapore', 'hong-kong', [...SINGAPORE_EAST, [2.00, 105.00], [4.00, 105.50], [8.50, 107.30], [11.00, 109.60], [17.50, 112.50], [21.50, 115.00], [22.15, 114.20]]],
  ['hong-kong', 'manila', [[22.15, 114.20], [21.50, 115.00], [14.75, 119.90], [14.30, 120.45], [14.33, 120.65], [14.50, 120.85]]],
  ['hong-kong', 'shanghai', [[22.15, 114.20], [22.10, 114.80], [24.00, 119.00], [25.00, 120.00], [27.00, 121.30], [30.50, 123.20], [31.00, 122.50], [31.35, 121.70], [31.40, 121.50]]],
  ['shanghai', 'busan', [[31.40, 121.50], [31.35, 121.70], [31.00, 122.50], [31.50, 123.00], [32.85, 126.80], [34.00, 128.20], [34.60, 129.00], [35.00, 129.00]]],
  ['busan', 'tokyo', [[35.00, 129.00], [34.60, 128.95], [34.05, 129.00], [33.50, 129.30], [33.00, 129.35], [31.50, 129.60], ...[...OSUMI].reverse(), [31.50, 131.70], [32.60, 133.00], [33.30, 135.80], [34.50, 138.80], [34.60, 139.50], ...[...TOKYO_BAY].reverse()]],
  ['shanghai', 'tokyo', [[31.40, 121.50], [31.35, 121.70], [31.00, 122.50], ...[...OSUMI].reverse(), [31.50, 131.70], [32.60, 133.00], [33.30, 135.80], [34.50, 138.80], [34.60, 139.50], ...[...TOKYO_BAY].reverse()]],
  ['tokyo', 'honolulu', [...TOKYO_BAY, [34.75, 140.20], ...[...OAHU_SOUTH].reverse()]],
  ['jakarta', 'darwin', [[-5.95, 106.85], [-5.75, 107.10], [-5.50, 110.00], [-6.50, 115.60], [-8.30, 115.85], [-9.00, 115.75], [-10.00, 117.00], [-10.80, 119.50], [-11.50, 123.00], [-11.80, 127.00], [-12.30, 130.40], [-12.42, 130.80]]],
  ['jakarta', 'perth', [[-6.08, 106.88], [-5.95, 106.85], [-5.85, 106.30], [-5.95, 105.75], [-6.20, 105.45], [-6.50, 104.90], [-7.50, 104.80], [-21.50, 112.50], [-26.00, 112.60], [-29.50, 113.90], [-31.50, 114.60], ...[...ROTTNEST].reverse()]],
  ['perth', 'melbourne', [...ROTTNEST, [-32.30, 115.35], [-33.50, 114.80], [-34.60, 114.90], [-35.30, 116.00], [-36.00, 121.00], [-36.00, 130.00], [-37.60, 138.00], [-39.10, 143.50], ...[...PORT_PHILLIP].reverse()]],
  ['perth', 'port-louis', [...ROTTNEST, [-21.00, 57.90], ...[...PORT_LOUIS_SOUTH].reverse()]],
  ['melbourne', 'sydney', [...PORT_PHILLIP, [-39.35, 146.30], [-38.60, 148.40], [-37.60, 150.20], [-35.10, 151.00], [-33.85, 151.35], [-33.84, 151.27]]],
  ['sydney', 'auckland', [[-33.84, 151.27], [-33.85, 151.35], [-33.95, 172.50], [-34.20, 173.30], [-35.00, 174.50], ...[...HAURAKI].reverse()]],
  ['auckland', 'suva', [...HAURAKI, [-20.00, 179.00], [-18.40, 178.75], [-18.20, 178.45]]],
  ['suva', 'papeete', [[-18.20, 178.45], [-18.40, 178.75], [-17.42, -149.80], [-17.52, -149.60]]],
  ['papeete', 'honolulu', [[-17.52, -149.60], [-17.42, -149.80], ...[...OAHU_SOUTH].reverse()]],
  ['honolulu', 'san-francisco', [...OAHU_SOUTH, [21.25, -157.50], [37.75, -122.75], [37.81, -122.52]]],
  ['honolulu', 'los-angeles', [...OAHU_SOUTH, [33.70, -120.20], [33.60, -119.30], [33.65, -118.60], [33.68, -118.20]]],
  ['vancouver', 'san-francisco', [[49.31, -123.17], [49.25, -123.30], [49.00, -123.35], [48.75, -123.20], [48.50, -123.25], [48.25, -123.20], [48.30, -123.80], [48.48, -124.85], [46.00, -124.40], [40.40, -124.70], [38.90, -124.00], [37.95, -123.20], [37.75, -122.75], [37.81, -122.52]]],
  ['san-francisco', 'los-angeles', [[37.81, -122.52], [37.60, -122.75], [36.50, -122.20], [35.50, -121.40], [34.35, -120.60], [34.25, -120.20], [34.20, -119.70], [33.95, -119.00], [33.65, -118.60], [33.68, -118.20]]],
  ['los-angeles', 'balboa', [[33.68, -118.20], [32.50, -118.00], [29.50, -116.60], [27.50, -115.50], [24.50, -112.80], [22.50, -110.20], [19.00, -105.50], [16.40, -99.90], [15.30, -97.00], [15.00, -95.50], [10.00, -86.20], [7.00, -82.50], [7.00, -80.20], [7.40, -79.70], [8.80, -79.50]]],
  ['balboa', 'colon', PANAMA_CANAL],
  ['balboa', 'callao', [[8.80, -79.50], [7.30, -79.60], [5.00, -79.50], [1.00, -80.30], [-2.00, -81.30], [-5.50, -81.60], [-12.10, -77.30]]],
  ['callao', 'valparaiso', [[-12.10, -77.30], [-14.50, -77.00], [-20.00, -73.00], [-33.00, -71.75]]],
  ['valparaiso', 'punta-arenas', [[-33.00, -71.75], [-37.20, -74.20], [-40.00, -75.00], [-50.00, -76.20], ...[...MAGELLAN].reverse()]],
  ['punta-arenas', 'montevideo', [[-53.00, -70.75], [-52.75, -70.45], [-52.62, -70.20], [-52.60, -69.95], [-52.52, -69.55], [-52.45, -69.00], [-52.40, -68.50], [-52.30, -67.80], [-48.00, -64.50], [-42.50, -61.00], [-38.50, -56.50], [-35.10, -55.00], [-34.97, -56.20]]],
  ['montevideo', 'buenos-aires', [[-34.97, -56.20], [-34.85, -56.60], [-34.60, -57.80]]],
  ['montevideo', 'rio-de-janeiro', [[-34.97, -56.20], [-35.08, -54.90], [-33.80, -52.40], [-28.50, -47.50], [-23.05, -43.13]]],
  ['rio-de-janeiro', 'salvador', [[-23.05, -43.13], [-23.15, -42.00], [-22.00, -40.50], [-18.00, -38.00], [-13.05, -38.55], [-12.98, -38.56]]],
  ['rio-de-janeiro', 'cape-town', [[-23.05, -43.13], [-23.20, -42.30], [-33.50, 18.00], [-33.85, 18.35]]],
  ['salvador', 'mindelo', [[-12.98, -38.56], [-13.05, -38.55], [-13.10, -38.30], [-12.60, -37.80], [-11.00, -36.40], [-8.50, -34.50], [-5.00, -33.50], [16.80, -25.30], [16.88, -25.08]]],
  ['mindelo', 'bridgetown', [[16.88, -25.08], [16.80, -25.30], [13.00, -59.45], [13.03, -59.66]]],
  ['mindelo', 'dakar', [[17.05, -24.85], [17.00, -22.90], [14.80, -17.60], [14.55, -17.35]]],
  ['mindelo', 'las-palmas', [[17.05, -24.85], [27.60, -15.30], [28.10, -15.35]]],
  ['las-palmas', 'dakar', [[28.10, -15.35], [27.60, -15.30], [21.00, -18.00], [14.80, -17.60], [14.55, -17.35]]],
  ['las-palmas', 'casablanca', [[28.30, -15.20], [29.00, -15.00], [30.60, -10.50], [33.00, -9.30], [33.80, -7.80]]],
  ['casablanca', 'gibraltar', [[33.70, -7.60], ...[...GIBRALTAR_WEST].reverse()]],
  ['lisbon', 'las-palmas', [[38.65, -9.30], [28.30, -15.30]]],
  ['lisbon', 'ponta-delgada', [[38.65, -9.30], [37.70, -25.60]]],
  ['dakar', 'lagos-nigeria', [[14.55, -17.35], [11.00, -17.30], [8.50, -14.50], [6.50, -12.00], [4.10, -7.60], [4.30, -2.00], [6.30, 3.42]]],
  ['lagos-nigeria', 'cape-town', [[6.30, 3.42], [3.00, 5.40], [-2.00, 7.20], [-15.00, 10.00], [-33.50, 18.00], [-33.85, 18.35]]],
  ['cape-town', 'durban', [[-33.85, 18.35], [-33.85, 18.30], [-34.10, 18.25], [-34.45, 18.40], [-35.00, 20.00], [-34.20, 26.00], [-32.50, 29.50], [-29.90, 31.30]]],
  ['durban', 'mombasa', [[-29.90, 31.30], [-27.50, 33.20], [-25.00, 35.80], [-22.00, 37.50], [-15.00, 42.50], [-10.50, 40.80], [-6.50, 40.10], [-4.10, 39.90]]],
  ['durban', 'port-louis', [[-29.90, 31.30], [-26.50, 45.50], [-22.00, 56.00], ...[...PORT_LOUIS_SOUTH].reverse()]],
  ['ponta-delgada', 'bermuda', [[37.70, -25.60], [32.40, -64.60]]],
  ['ponta-delgada', 'halifax', [[37.70, -25.60], [44.40, -63.50]]],
  ['bermuda', 'new-york', [[32.40, -64.60], [32.60, -64.70], [39.50, -73.90], [40.42, -73.85], [40.60, -74.04]]],
  ['bermuda', 'san-juan', [[32.40, -64.60], [18.60, -66.10], [18.55, -66.15]]],
  ['bermuda', 'miami', [[32.40, -64.60], [32.60, -64.70], [28.00, -78.00], [27.50, -79.70], [25.76, -80.00]]],
  ['new-york', 'boston', [[40.60, -74.04], [40.42, -73.85], [40.45, -72.00], [40.90, -71.50], [41.60, -69.60], [42.15, -69.75], [42.30, -70.30], [42.35, -70.85]]],
  ['boston', 'halifax', [[42.35, -70.85], [42.60, -70.50], [43.20, -65.70], [44.40, -63.40]]],
  ['new-york', 'miami', [[40.60, -74.04], [40.42, -73.85], [39.50, -73.90], [38.50, -74.60], [35.10, -75.20], [32.00, -79.80], [28.50, -80.20], [27.60, -79.95], [26.70, -79.85], [25.76, -80.05]]],
  ['miami', 'havana', [[25.76, -80.10], [25.00, -80.05], [24.20, -81.00], [23.20, -82.40]]],
  ['havana', 'kingston', [[23.20, -82.40], [23.25, -84.00], [22.40, -85.30], [21.60, -85.20], [17.60, -77.30], [17.90, -76.85]]],
  ['kingston', 'san-juan', [[17.90, -76.85], [17.65, -76.60], [17.20, -71.60], [17.85, -68.30], [18.40, -67.60], [18.65, -67.00], [18.55, -66.15]]],
  ['kingston', 'cartagena-colombia', [[17.90, -76.85], [17.85, -76.80], [10.45, -75.65]]],
  ['kingston', 'colon', [[17.90, -76.85], [17.85, -76.90], [9.40, -79.90]]],
  ['colon', 'cartagena-colombia', [[9.40, -79.90], [9.85, -79.40], [10.00, -78.00], [10.38, -75.75]]],
  ['san-juan', 'bridgetown', [[18.55, -66.15], [18.60, -65.30], [18.50, -64.00], [18.80, -63.00], [17.90, -61.20], [16.50, -60.60], [13.25, -59.30], [13.00, -59.42], [12.98, -59.60], [13.08, -59.66]]],
];

export function nauticalMiles(a, b) {
  const radians = (value) => value * Math.PI / 180;
  const dLat = radians(b[0] - a[0]);
  const dLon = radians(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(radians(a[0])) * Math.cos(radians(b[0])) * Math.sin(dLon / 2) ** 2;
  return 3440.065 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}


const portsById = new Map(ports.map((port) => [port.id, port]));
const point = (port) => [port.lat, port.lon];
const pathDistance = (path) => path.slice(1).reduce((total, next, index) => total + nauticalMiles(path[index], next), 0);

const network = new Map(ports.map((port) => [port.id, []]));
function connect(from, to, via) {
  const path = [point(from), ...via, point(to)];
  const distance = pathDistance(path);
  network.get(from.id).push({ to, path, distance });
  network.get(to.id).push({ to: from, path: [...path].reverse(), distance });
}
coastline.slice(1).forEach((port, index) => connect(coastline[index], port, coastline[index].via ?? []));
for (const [fromId, toId, via] of lanes) connect(portsById.get(fromId), portsById.get(toId), via);

// Keeps consecutive longitudes within 180° so lines crossing the antimeridian are drawn the short way.
function unwrap(path) {
  const result = [];
  for (const [lat, lon] of path) {
    let adjusted = lon;
    const previous = result.at(-1)?.[1];
    if (previous !== undefined) while (adjusted - previous > 180) adjusted -= 360;
    if (previous !== undefined) while (previous - adjusted > 180) adjusted += 360;
    result.push([lat, adjusted]);
  }
  return result;
}

// Shortest sea route, where every mile beyond a day's sail without a harbor counts extra.
// This favors hopping between coastal ports over long open-water passages when the detour is modest.
function findRoute(origin, destination, dailyRange) {
  const cost = new Map([[origin.id, 0]]);
  const previous = new Map();
  const done = new Set();
  while (true) {
    let current = null;
    for (const [id, value] of cost) if (!done.has(id) && (current === null || value < cost.get(current))) current = id;
    if (current === null) throw new Error('No sea route connects these cities yet.');
    if (current === destination.id) break;
    done.add(current);
    for (const edge of network.get(current)) {
      const next = cost.get(current) + edge.distance + 0.5 * Math.max(0, edge.distance - dailyRange);
      if (next < (cost.get(edge.to.id) ?? Infinity)) {
        cost.set(edge.to.id, next);
        previous.set(edge.to.id, { from: current, edge });
      }
    }
  }
  const segments = [];
  for (let id = destination.id; id !== origin.id; id = previous.get(id).from) segments.unshift(previous.get(id).edge);
  return segments;
}

export function planVoyage(originId, destinationId, speed, maxHours) {
  const origin = portsById.get(originId);
  const destination = portsById.get(destinationId);
  if (!origin || !destination) throw new Error('Choose two supported coastal cities.');
  if (origin === destination) throw new Error('Choose a destination different from your departure.');
  if (!Number.isFinite(speed) || speed < 2 || speed > 15) throw new Error('Choose a cruising speed between 2 and 15 knots.');
  if (!Number.isFinite(maxHours) || maxHours < 4 || maxHours > 12) throw new Error('Choose a daily sailing limit between 4 and 12 hours.');
  const segments = findRoute(origin, destination, speed * maxHours);
  const routePorts = [origin, ...segments.map((segment) => segment.to)];
  const legs = [];
  let from = 0;
  while (from < routePorts.length - 1) {
    let to = from;
    let distance = 0;
    while (to < segments.length && (distance + segments[to].distance) / speed <= maxHours) {
      distance += segments[to].distance;
      to++;
    }
    if (to === from) {
      distance = segments[to].distance;
      to++;
    }
    const hours = distance / speed;
    const exceedsLimit = hours > maxHours;
    // A passage beyond the daily limit means sailing through the night; count the calendar days it spans.
    legs.push({ from: routePorts[from], to: routePorts[to], toIndex: to, distance, hours, exceedsLimit, days: exceedsLimit ? Math.ceil(hours / 24) : 1 });
    from = to;
  }
  const distance = segments.reduce((total, segment) => total + segment.distance, 0);
  const path = unwrap(segments.flatMap((segment, index) => index ? segment.path.slice(1) : segment.path));
  const portPoints = [path[0]];
  segments.reduce((index, segment) => (portPoints.push(path[index + segment.path.length - 1]), index + segment.path.length - 1), 0);
  // Map positions of the departure and each overnight stop, on the same unwrapped longitudes as `path`.
  const stopPoints = [portPoints[0], ...legs.map((leg) => portPoints[leg.toIndex])];
  legs.forEach((leg) => delete leg.toIndex);
  return { origin, destination, speed, maxHours, distance, hours: distance / speed, days: legs.reduce((total, leg) => total + leg.days, 0), legs, path, stopPoints };
}

// Every sea corridor once, for checks and overviews.
export function seaLanes() {
  const seen = new Set();
  const result = [];
  for (const [id, edges] of network) for (const edge of edges) {
    const key = [id, edge.to.id].sort().join('|');
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({ from: id, to: edge.to.id, path: edge.path, distance: edge.distance });
  }
  return result;
}
