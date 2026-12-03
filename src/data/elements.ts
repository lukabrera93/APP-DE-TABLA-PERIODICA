import { ChemicalElement, ElementBlock, ElementCategory, MatterState } from '../types/chemistry';

function getElementBlock(number: number, group: number, category: ElementCategory): ElementBlock {
  if (category === 'lanthanide' || category === 'actinide') return 'f';
  if (number === 2 || group <= 2) return 's';
  if (group >= 13) return 'p';
  return 'd';
}

type RawTuple = [
  number,         // 0: atomic number
  string,         // 1: symbol
  string,         // 2: es name
  string,         // 3: en name
  string,         // 4: fr name
  string,         // 5: pt name
  number,         // 6: atomic mass
  ElementCategory,// 7: category
  number,         // 8: group (1..18)
  number,         // 9: period (1..7)
  number,         // 10: gridRow (1..10)
  number,         // 11: gridCol (1..18)
  MatterState,    // 12: stateAtSTP
  number | null,  // 13: electronegativity (Pauling)
  string,         // 14: electronConfiguration
  number[],       // 15: shells
  number | null,  // 16: meltingPointK
  number | null,  // 17: boilingPointK
  number | null,  // 18: density g/cm3
  number | null,  // 19: ionizationEnergyEV
  number | null,  // 20: atomicRadiusPm
  string,         // 21: oxidationStates
  string,         // 22: discoveredBy
  string,         // 23: yearDiscovered
  string          // 24: cpkHex
];

const RAW_ELEMENTS: RawTuple[] = [
  [1, 'H', 'Hidrógeno', 'Hydrogen', 'Hydrogène', 'Hidrogênio', 1.008, 'reactive-nonmetal', 1, 1, 1, 1, 'gas', 2.20, '1s1', [1], 13.99, 20.27, 0.00008988, 13.598, 53, '-1, +1', 'Henry Cavendish', '1766', '#E2E8F0'],
  [2, 'He', 'Helio', 'Helium', 'Hélium', 'Hélio', 4.0026, 'noble-gas', 18, 1, 1, 18, 'gas', null, '1s2', [2], 0.95, 4.22, 0.0001785, 24.587, 31, '0', 'Pierre Janssen & Norman Lockyer', '1868', '#BAE6FD'],
  [3, 'Li', 'Litio', 'Lithium', 'Lithium', 'Lítio', 6.94, 'alkali-metal', 1, 2, 2, 1, 'solid', 0.98, '[He] 2s1', [2, 1], 453.65, 1603, 0.534, 5.392, 167, '+1', 'Johan August Arfwedson', '1817', '#C084FC'],
  [4, 'Be', 'Berilio', 'Beryllium', 'Béryllium', 'Berílio', 9.0122, 'alkaline-earth', 2, 2, 2, 2, 'solid', 1.57, '[He] 2s2', [2, 2], 1560, 2742, 1.85, 9.323, 112, '+2', 'Louis Nicolas Vauquelin', '1798', '#86EFAC'],
  [5, 'B', 'Boro', 'Boron', 'Bore', 'Boro', 10.81, 'metalloid', 13, 2, 2, 13, 'solid', 2.04, '[He] 2s2 2p1', [2, 3], 2349, 4200, 2.34, 8.298, 87, '+3', 'Joseph Louis Gay-Lussac', '1808', '#FDBA74'],
  [6, 'C', 'Carbono', 'Carbon', 'Carbone', 'Carbono', 12.011, 'reactive-nonmetal', 14, 2, 2, 14, 'solid', 2.55, '[He] 2s2 2p2', [2, 4], 3823, 4098, 2.267, 11.260, 67, '-4, +2, +4', 'Antigüedad', 'Antigüedad', '#475569'],
  [7, 'N', 'Nitrógeno', 'Nitrogen', 'Azote', 'Nitrogênio', 14.007, 'reactive-nonmetal', 15, 2, 2, 15, 'gas', 3.04, '[He] 2s2 2p3', [2, 5], 63.15, 77.36, 0.001251, 14.534, 56, '-3, +3, +5', 'Daniel Rutherford', '1772', '#3B82F6'],
  [8, 'O', 'Oxígeno', 'Oxygen', 'Oxygène', 'Oxigênio', 15.999, 'reactive-nonmetal', 16, 2, 2, 16, 'gas', 3.44, '[He] 2s2 2p4', [2, 6], 54.36, 90.20, 0.001429, 13.618, 48, '-2, -1', 'Carl Wilhelm Scheele', '1771', '#EF4444'],
  [9, 'F', 'Flúor', 'Fluorine', 'Fluor', 'Flúor', 18.998, 'reactive-nonmetal', 17, 2, 2, 17, 'gas', 3.98, '[He] 2s2 2p5', [2, 7], 53.53, 85.03, 0.001696, 17.423, 42, '-1', 'Henri Moissan', '1886', '#84CC16'],
  [10, 'Ne', 'Neón', 'Neon', 'Néon', 'Neônio', 20.180, 'noble-gas', 18, 2, 2, 18, 'gas', null, '[He] 2s2 2p6', [2, 8], 24.56, 27.07, 0.0008999, 21.565, 38, '0', 'William Ramsay & Morris Travers', '1898', '#67E8F9'],
  [11, 'Na', 'Sodio', 'Sodium', 'Sodium', 'Sódio', 22.990, 'alkali-metal', 1, 3, 3, 1, 'solid', 0.93, '[Ne] 3s1', [2, 8, 1], 370.87, 1156, 0.968, 5.139, 190, '+1', 'Humphry Davy', '1807', '#A855F7'],
  [12, 'Mg', 'Magnesio', 'Magnesium', 'Magnésium', 'Magnésio', 24.305, 'alkaline-earth', 2, 3, 3, 2, 'solid', 1.31, '[Ne] 3s2', [2, 8, 2], 923, 1363, 1.738, 7.646, 145, '+2', 'Joseph Black', '1755', '#4ADE80'],
  [13, 'Al', 'Aluminio', 'Aluminum', 'Aluminium', 'Alumínio', 26.982, 'post-transition', 13, 3, 3, 13, 'solid', 1.61, '[Ne] 3s2 3p1', [2, 8, 3], 933.47, 2743, 2.70, 5.986, 118, '+3', 'Hans Christian Ørsted', '1825', '#94A3B8'],
  [14, 'Si', 'Silicio', 'Silicon', 'Silicium', 'Silício', 28.085, 'metalloid', 14, 3, 3, 14, 'solid', 1.90, '[Ne] 3s2 3p2', [2, 8, 4], 1687, 3538, 2.329, 8.152, 111, '-4, +2, +4', 'Jöns Jacob Berzelius', '1824', '#F59E0B'],
  [15, 'P', 'Fósforo', 'Phosphorus', 'Phosphore', 'Fósforo', 30.974, 'reactive-nonmetal', 15, 3, 3, 15, 'solid', 2.19, '[Ne] 3s2 3p3', [2, 8, 5], 317.30, 553.6, 1.823, 10.487, 98, '-3, +3, +5', 'Hennig Brand', '1669', '#F97316'],
  [16, 'S', 'Azufre', 'Sulfur', 'Soufre', 'Enxofre', 32.06, 'reactive-nonmetal', 16, 3, 3, 16, 'solid', 2.58, '[Ne] 3s2 3p4', [2, 8, 6], 388.36, 717.8, 2.07, 10.360, 88, '-2, +4, +6', 'Antigüedad', 'Antigüedad', '#EAB308'],
  [17, 'Cl', 'Cloro', 'Chlorine', 'Chlore', 'Cloro', 35.45, 'reactive-nonmetal', 17, 3, 3, 17, 'gas', 3.16, '[Ne] 3s2 3p5', [2, 8, 7], 171.6, 239.11, 0.0032, 12.968, 79, '-1, +1, +5, +7', 'Carl Wilhelm Scheele', '1774', '#22C55E'],
  [18, 'Ar', 'Argón', 'Argon', 'Argon', 'Argônio', 39.948, 'noble-gas', 18, 3, 3, 18, 'gas', null, '[Ne] 3s2 3p6', [2, 8, 8], 83.81, 87.30, 0.001784, 15.760, 71, '0', 'Lord Rayleigh & William Ramsay', '1894', '#38BDF8'],
  [19, 'K', 'Potasio', 'Potassium', 'Potassium', 'Potássio', 39.098, 'alkali-metal', 1, 4, 4, 1, 'solid', 0.82, '[Ar] 4s1', [2, 8, 8, 1], 336.7, 1032, 0.89, 4.341, 243, '+1', 'Humphry Davy', '1807', '#9333EA'],
  [20, 'Ca', 'Calcio', 'Calcium', 'Calcium', 'Cálcio', 40.078, 'alkaline-earth', 2, 4, 4, 2, 'solid', 1.00, '[Ar] 4s2', [2, 8, 8, 2], 1115, 1757, 1.55, 6.113, 194, '+2', 'Humphry Davy', '1808', '#22C55E'],
  [21, 'Sc', 'Escandio', 'Scandium', 'Scandium', 'Escândio', 44.956, 'transition-metal', 3, 4, 4, 3, 'solid', 1.36, '[Ar] 3d1 4s2', [2, 8, 9, 2], 1814, 3109, 2.985, 6.561, 184, '+3', 'Lars Fredrik Nilson', '1879', '#CBD5E1'],
  [22, 'Ti', 'Titanio', 'Titanium', 'Titane', 'Titânio', 47.867, 'transition-metal', 4, 4, 4, 4, 'solid', 1.54, '[Ar] 3d2 4s2', [2, 8, 10, 2], 1941, 3560, 4.506, 6.828, 176, '+2, +3, +4', 'William Gregor', '1791', '#94A3B8'],
  [23, 'V', 'Vanadio', 'Vanadium', 'Vanadium', 'Vanádio', 50.942, 'transition-metal', 5, 4, 4, 5, 'solid', 1.63, '[Ar] 3d3 4s2', [2, 8, 11, 2], 2183, 3680, 6.11, 6.746, 171, '+2, +3, +4, +5', 'Andrés Manuel del Río', '1801', '#64748B'],
  [24, 'Cr', 'Cromo', 'Chromium', 'Chrome', 'Cromo', 51.996, 'transition-metal', 6, 4, 4, 6, 'solid', 1.66, '[Ar] 3d5 4s1', [2, 8, 13, 1], 2180, 2944, 7.15, 6.767, 166, '+2, +3, +6', 'Louis Nicolas Vauquelin', '1797', '#60A5FA'],
  [25, 'Mn', 'Manganeso', 'Manganese', 'Manganèse', 'Manganês', 54.938, 'transition-metal', 7, 4, 4, 7, 'solid', 1.55, '[Ar] 3d5 4s2', [2, 8, 13, 2], 1519, 2334, 7.21, 7.434, 161, '+2, +4, +7', 'Johan Gottlieb Gahn', '1774', '#A78BFA'],
  [26, 'Fe', 'Hierro', 'Iron', 'Fer', 'Ferro', 55.845, 'transition-metal', 8, 4, 4, 8, 'solid', 1.83, '[Ar] 3d6 4s2', [2, 8, 14, 2], 1811, 3134, 7.874, 7.902, 156, '+2, +3', 'Antigüedad', 'Antigüedad', '#EA580C'],
  [27, 'Co', 'Cobalto', 'Cobalt', 'Cobalt', 'Cobalto', 58.933, 'transition-metal', 9, 4, 4, 9, 'solid', 1.88, '[Ar] 3d7 4s2', [2, 8, 15, 2], 1768, 3200, 8.90, 7.881, 152, '+2, +3', 'Georg Brandt', '1735', '#EC4899'],
  [28, 'Ni', 'Níquel', 'Nickel', 'Nickel', 'Níquel', 58.693, 'transition-metal', 10, 4, 4, 10, 'solid', 1.91, '[Ar] 3d8 4s2', [2, 8, 16, 2], 1728, 3003, 8.908, 7.640, 149, '+2, +3', 'Axel Fredrik Cronstedt', '1751', '#10B981'],
  [29, 'Cu', 'Cobre', 'Copper', 'Cuivre', 'Cobre', 63.546, 'transition-metal', 11, 4, 4, 11, 'solid', 1.90, '[Ar] 3d10 4s1', [2, 8, 18, 1], 1357.77, 2835, 8.96, 7.726, 145, '+1, +2', 'Antigüedad', 'Antigüedad', '#D97706'],
  [30, 'Zn', 'Zinc', 'Zinc', 'Zinc', 'Zinco', 65.38, 'transition-metal', 12, 4, 4, 12, 'solid', 1.65, '[Ar] 3d10 4s2', [2, 8, 18, 2], 692.68, 1180, 7.14, 9.394, 142, '+2', 'Andreas Sigismund Marggraf', '1746', '#6366F1'],
  [31, 'Ga', 'Galio', 'Gallium', 'Gallium', 'Gálio', 69.723, 'post-transition', 13, 4, 4, 13, 'solid', 1.81, '[Ar] 3d10 4s2 4p1', [2, 8, 18, 3], 302.91, 2673, 5.91, 5.999, 136, '+3', 'Lecoq de Boisbaudran', '1875', '#B45309'],
  [32, 'Ge', 'Germanio', 'Germanium', 'Germanium', 'Germânio', 72.630, 'metalloid', 14, 4, 4, 14, 'solid', 2.01, '[Ar] 3d10 4s2 4p2', [2, 8, 18, 4], 1211.4, 3106, 5.323, 7.900, 125, '+2, +4', 'Clemens Winkler', '1886', '#0D9488'],
  [33, 'As', 'Arsénico', 'Arsenic', 'Arsenic', 'Arsênio', 74.922, 'metalloid', 15, 4, 4, 15, 'solid', 2.18, '[Ar] 3d10 4s2 4p3', [2, 8, 18, 5], 1090, 887, 5.727, 9.789, 114, '-3, +3, +5', 'Alberto Magno', '1250', '#9333EA'],
  [34, 'Se', 'Selenio', 'Selenium', 'Sélénium', 'Selênio', 78.971, 'reactive-nonmetal', 16, 4, 4, 16, 'solid', 2.55, '[Ar] 3d10 4s2 4p4', [2, 8, 18, 6], 494, 958, 4.81, 9.752, 103, '-2, +4, +6', 'Jöns Jacob Berzelius', '1817', '#F59E0B'],
  [35, 'Br', 'Bromo', 'Bromine', 'Brome', 'Bromo', 79.904, 'reactive-nonmetal', 17, 4, 4, 17, 'liquid', 2.96, '[Ar] 3d10 4s2 4p5', [2, 8, 18, 7], 265.8, 332.0, 3.1028, 11.814, 94, '-1, +1, +5', 'Antoine Jérôme Balard', '1826', '#991B1B'],
  [36, 'Kr', 'Kriptón', 'Krypton', 'Krypton', 'Criptônio', 83.798, 'noble-gas', 18, 4, 4, 18, 'gas', 3.00, '[Ar] 3d10 4s2 4p6', [2, 8, 18, 8], 115.78, 119.93, 0.003749, 14.000, 88, '0, +2', 'William Ramsay & Morris Travers', '1898', '#38BDF8'],
  [37, 'Rb', 'Rubidio', 'Rubidium', 'Rubidium', 'Rubídio', 85.468, 'alkali-metal', 1, 5, 5, 1, 'solid', 0.82, '[Kr] 5s1', [2, 8, 18, 8, 1], 312.45, 961, 1.532, 4.177, 265, '+1', 'Robert Bunsen & Gustav Kirchhoff', '1861', '#7E22CE'],
  [38, 'Sr', 'Estroncio', 'Strontium', 'Strontium', 'Estrôncio', 87.62, 'alkaline-earth', 2, 5, 5, 2, 'solid', 0.95, '[Kr] 5s2', [2, 8, 18, 8, 2], 1050, 1650, 2.64, 5.695, 219, '+2', 'William Cruickshank', '1787', '#16A34A'],
  [39, 'Y', 'Itrio', 'Yttrium', 'Yttrium', 'Ítrio', 88.906, 'transition-metal', 3, 5, 5, 3, 'solid', 1.22, '[Kr] 4d1 5s2', [2, 8, 18, 9, 2], 1799, 3203, 4.472, 6.217, 212, '+3', 'Johan Gadolin', '1794', '#38BDF8'],
  [40, 'Zr', 'Circonio', 'Zirconium', 'Zirconium', 'Zircônio', 91.224, 'transition-metal', 4, 5, 5, 4, 'solid', 1.33, '[Kr] 4d2 5s2', [2, 8, 18, 10, 2], 2128, 4650, 6.52, 6.634, 206, '+4', 'Martin Heinrich Klaproth', '1789', '#06B6D4'],
  [41, 'Nb', 'Niobio', 'Niobium', 'Niobium', 'Nióbio', 92.906, 'transition-metal', 5, 5, 5, 5, 'solid', 1.60, '[Kr] 4d4 5s1', [2, 8, 18, 12, 1], 2750, 5017, 8.57, 6.759, 198, '+5', 'Charles Hatchett', '1801', '#0EA5E9'],
  [42, 'Mo', 'Molibdeno', 'Molybdenum', 'Molybdène', 'Molibdênio', 95.95, 'transition-metal', 6, 5, 5, 6, 'solid', 2.16, '[Kr] 4d5 5s1', [2, 8, 18, 13, 1], 2896, 4912, 10.28, 7.092, 190, '+4, +6', 'Carl Wilhelm Scheele', '1778', '#14B8A6'],
  [43, 'Tc', 'Tecnecio', 'Technetium', 'Technétium', 'Tecnécio', 98, 'transition-metal', 7, 5, 5, 7, 'solid', 1.90, '[Kr] 4d5 5s2', [2, 8, 18, 13, 2], 2430, 4538, 11, 7.28, 183, '+4, +7', 'Carlo Perrier & Emilio Segrè', '1937', '#0D9488'],
  [44, 'Ru', 'Rutenio', 'Ruthenium', 'Ruthénium', 'Rutênio', 101.07, 'transition-metal', 8, 5, 5, 8, 'solid', 2.20, '[Kr] 4d7 5s1', [2, 8, 18, 15, 1], 2607, 4423, 12.45, 7.361, 178, '+3, +4, +8', 'Karl Ernst Claus', '1844', '#0F766E'],
  [45, 'Rh', 'Rodio', 'Rhodium', 'Rhodium', 'Ródio', 102.91, 'transition-metal', 9, 5, 5, 9, 'solid', 2.28, '[Kr] 4d8 5s1', [2, 8, 18, 16, 1], 2237, 3968, 12.41, 7.459, 173, '+3', 'William Hyde Wollaston', '1804', '#0284C7'],
  [46, 'Pd', 'Paladio', 'Palladium', 'Palladium', 'Paládio', 106.42, 'transition-metal', 10, 5, 5, 10, 'solid', 2.20, '[Kr] 4d10', [2, 8, 18, 18], 1828.05, 3236, 12.023, 8.337, 169, '+2, +4', 'William Hyde Wollaston', '1802', '#0369A1'],
  [47, 'Ag', 'Plata', 'Silver', 'Argent', 'Prata', 107.87, 'transition-metal', 11, 5, 5, 11, 'solid', 1.93, '[Kr] 4d10 5s1', [2, 8, 18, 18, 1], 1234.93, 2435, 10.49, 7.576, 165, '+1', 'Antigüedad', 'Antigüedad', '#CBD5E1'],
  [48, 'Cd', 'Cadmio', 'Cadmium', 'Cadmium', 'Cádmio', 112.41, 'transition-metal', 12, 5, 5, 12, 'solid', 1.69, '[Kr] 4d10 5s2', [2, 8, 18, 18, 2], 594.22, 1040, 8.65, 8.994, 161, '+2', 'Karl Samuel Leberecht Hermann', '1817', '#FACC15'],
  [49, 'In', 'Indio', 'Indium', 'Indium', 'Índio', 114.82, 'post-transition', 13, 5, 5, 13, 'solid', 1.78, '[Kr] 4d10 5s2 5p1', [2, 8, 18, 18, 3], 429.75, 2345, 7.31, 5.786, 156, '+3', 'Ferdinand Reich', '1863', '#A16207'],
  [50, 'Sn', 'Estaño', 'Tin', 'Étain', 'Estanho', 118.71, 'post-transition', 14, 5, 5, 14, 'solid', 1.96, '[Kr] 4d10 5s2 5p2', [2, 8, 18, 18, 4], 505.08, 2875, 7.265, 7.344, 145, '+2, +4', 'Antigüedad', 'Antigüedad', '#64748B'],
  [51, 'Sb', 'Antimonio', 'Antimony', 'Antimoine', 'Antimônio', 121.76, 'metalloid', 15, 5, 5, 15, 'solid', 2.05, '[Kr] 4d10 5s2 5p3', [2, 8, 18, 18, 5], 903.78, 1908, 6.697, 8.608, 133, '-3, +3, +5', 'Antigüedad', 'Antigüedad', '#7C3AED'],
  [52, 'Te', 'Telurio', 'Tellurium', 'Tellure', 'Telúrio', 127.60, 'metalloid', 16, 5, 5, 16, 'solid', 2.10, '[Kr] 4d10 5s2 5p4', [2, 8, 18, 18, 6], 722.66, 1261, 6.24, 9.010, 123, '-2, +4, +6', 'Franz-Joseph Müller von Reichenstein', '1782', '#D97706'],
  [53, 'I', 'Yodo', 'Iodine', 'Iode', 'Iodo', 126.90, 'reactive-nonmetal', 17, 5, 5, 17, 'solid', 2.66, '[Kr] 4d10 5s2 5p5', [2, 8, 18, 18, 7], 386.85, 457.4, 4.933, 10.451, 115, '-1, +1, +5, +7', 'Bernard Courtois', '1811', '#7E22CE'],
  [54, 'Xe', 'Xenón', 'Xenon', 'Xénon', 'Xenônio', 131.29, 'noble-gas', 18, 5, 5, 18, 'gas', 2.60, '[Kr] 4d10 5s2 5p6', [2, 8, 18, 18, 8], 161.4, 165.05, 0.005894, 12.130, 108, '0, +2, +4, +6', 'William Ramsay & Morris Travers', '1898', '#0284C7'],
  [55, 'Cs', 'Cesio', 'Cesium', 'Césium', 'Césio', 132.91, 'alkali-metal', 1, 6, 6, 1, 'solid', 0.79, '[Xe] 6s1', [2, 8, 18, 18, 8, 1], 301.7, 944, 1.93, 3.894, 298, '+1', 'Robert Bunsen & Gustav Kirchhoff', '1860', '#6D28D9'],
  [56, 'Ba', 'Bario', 'Barium', 'Baryum', 'Bário', 137.33, 'alkaline-earth', 2, 6, 6, 2, 'solid', 0.89, '[Xe] 6s2', [2, 8, 18, 18, 8, 2], 1000, 2118, 3.51, 5.212, 253, '+2', 'Carl Wilhelm Scheele', '1772', '#15803D'],
  [57, 'La', 'Lantano', 'Lanthanum', 'Lanthane', 'Lantânio', 138.91, 'lanthanide', 3, 6, 9, 4, 'solid', 1.10, '[Xe] 5d1 6s2', [2, 8, 18, 18, 9, 2], 1193, 3737, 6.162, 5.577, 195, '+3', 'Carl Gustaf Mosander', '1838', '#38BDF8'],
  [58, 'Ce', 'Cerio', 'Cerium', 'Cérium', 'Cério', 140.12, 'lanthanide', 3, 6, 9, 5, 'solid', 1.12, '[Xe] 4f1 5d1 6s2', [2, 8, 18, 19, 9, 2], 1068, 3716, 6.77, 5.539, 185, '+3, +4', 'Martin Heinrich Klaproth', '1803', '#FDE047'],
  [59, 'Pr', 'Praseodimio', 'Praseodymium', 'Praséodyme', 'Praseodímio', 140.91, 'lanthanide', 3, 6, 9, 6, 'solid', 1.13, '[Xe] 4f3 6s2', [2, 8, 18, 21, 8, 2], 1208, 3403, 6.77, 5.473, 247, '+3', 'Carl Auer von Welsbach', '1885', '#86EFAC'],
  [60, 'Nd', 'Neodimio', 'Neodymium', 'Néodyme', 'Neodímio', 144.24, 'lanthanide', 3, 6, 9, 7, 'solid', 1.14, '[Xe] 4f4 6s2', [2, 8, 18, 22, 8, 2], 1297, 3347, 7.01, 5.525, 206, '+3', 'Carl Auer von Welsbach', '1885', '#4ADE80'],
  [61, 'Pm', 'Prometio', 'Promethium', 'Prométhium', 'Promécio', 145, 'lanthanide', 3, 6, 9, 8, 'solid', 1.13, '[Xe] 4f5 6s2', [2, 8, 18, 23, 8, 2], 1315, 3273, 7.26, 5.582, 205, '+3', 'Jacob A. Marinsky', '1945', '#34D399'],
  [62, 'Sm', 'Samario', 'Samarium', 'Samarium', 'Samário', 150.36, 'lanthanide', 3, 6, 9, 9, 'solid', 1.17, '[Xe] 4f6 6s2', [2, 8, 18, 24, 8, 2], 1345, 2173, 7.52, 5.644, 238, '+2, +3', 'Lecoq de Boisbaudran', '1879', '#2DD4BF'],
  [63, 'Eu', 'Europio', 'Europium', 'Europium', 'Európio', 151.96, 'lanthanide', 3, 6, 9, 10, 'solid', 1.20, '[Xe] 4f7 6s2', [2, 8, 18, 25, 8, 2], 1099, 1802, 5.244, 5.670, 231, '+2, +3', 'Eugène-Anatole Demarçay', '1896', '#22D3EE'],
  [64, 'Gd', 'Gadolinio', 'Gadolinium', 'Gadolinium', 'Gadolínio', 157.25, 'lanthanide', 3, 6, 9, 11, 'solid', 1.20, '[Xe] 4f7 5d1 6s2', [2, 8, 18, 25, 9, 2], 1585, 3273, 7.90, 6.150, 233, '+3', 'Jean Charles Galissard de Marignac', '1880', '#38BDF8'],
  [65, 'Tb', 'Terbio', 'Terbium', 'Terbium', 'Térbio', 158.93, 'lanthanide', 3, 6, 9, 12, 'solid', 1.20, '[Xe] 4f9 6s2', [2, 8, 18, 27, 8, 2], 1629, 3396, 8.23, 5.864, 225, '+3', 'Carl Gustaf Mosander', '1843', '#60A5FA'],
  [66, 'Dy', 'Disprosio', 'Dysprosium', 'Dysprosium', 'Disprósio', 162.50, 'lanthanide', 3, 6, 9, 13, 'solid', 1.22, '[Xe] 4f10 6s2', [2, 8, 18, 28, 8, 2], 1680, 2840, 8.54, 5.939, 228, '+3', 'Lecoq de Boisbaudran', '1886', '#818CF8'],
  [67, 'Ho', 'Holmio', 'Holmium', 'Holmium', 'Hólmio', 164.93, 'lanthanide', 3, 6, 9, 14, 'solid', 1.23, '[Xe] 4f11 6s2', [2, 8, 18, 29, 8, 2], 1734, 2873, 8.79, 6.022, 226, '+3', 'Marc Delafontaine', '1878', '#A78BFA'],
  [68, 'Er', 'Erbio', 'Erbium', 'Erbium', 'Érbio', 167.26, 'lanthanide', 3, 6, 9, 15, 'solid', 1.24, '[Xe] 4f12 6s2', [2, 8, 18, 30, 8, 2], 1802, 3141, 9.066, 6.108, 226, '+3', 'Carl Gustaf Mosander', '1843', '#C084FC'],
  [69, 'Tm', 'Tulio', 'Thulium', 'Thulium', 'Túlio', 168.93, 'lanthanide', 3, 6, 9, 16, 'solid', 1.25, '[Xe] 4f13 6s2', [2, 8, 18, 31, 8, 2], 1818, 2223, 9.32, 6.184, 222, '+3', 'Per Teodor Cleve', '1879', '#E879F9'],
  [70, 'Yb', 'Iterbio', 'Ytterbium', 'Ytterbium', 'Itérbio', 173.05, 'lanthanide', 3, 6, 9, 17, 'solid', 1.10, '[Xe] 4f14 6s2', [2, 8, 18, 32, 8, 2], 1097, 1469, 6.90, 6.254, 222, '+2, +3', 'Jean Charles Galissard de Marignac', '1878', '#F472B6'],
  [71, 'Lu', 'Lutecio', 'Lutetium', 'Lutécium', 'Lutécio', 174.97, 'lanthanide', 3, 6, 9, 18, 'solid', 1.27, '[Xe] 4f14 5d1 6s2', [2, 8, 18, 32, 9, 2], 1925, 3675, 9.841, 5.426, 217, '+3', 'Georges Urbain', '1907', '#FB7185'],
  [72, 'Hf', 'Hafnio', 'Hafnium', 'Hafnium', 'Háfnio', 178.49, 'transition-metal', 4, 6, 6, 4, 'solid', 1.30, '[Xe] 4f14 5d2 6s2', [2, 8, 18, 32, 10, 2], 2506, 4876, 13.31, 6.825, 208, '+4', 'Dirk Coster & George de Hevesy', '1923', '#38BDF8'],
  [73, 'Ta', 'Tantalio', 'Tantalum', 'Tantale', 'Tântalo', 180.95, 'transition-metal', 5, 6, 6, 5, 'solid', 1.50, '[Xe] 4f14 5d3 6s2', [2, 8, 18, 32, 11, 2], 3290, 5731, 16.69, 7.550, 200, '+5', 'Anders Gustaf Ekeberg', '1802', '#3B82F6'],
  [74, 'W', 'Wolframio', 'Tungsten', 'Tungstène', 'Tungstênio', 183.84, 'transition-metal', 6, 6, 6, 6, 'solid', 2.36, '[Xe] 4f14 5d4 6s2', [2, 8, 18, 32, 12, 2], 3695, 6203, 19.25, 7.864, 193, '+4, +6', 'Juan José y Fausto Elhúyar', '1783', '#1D4ED8'],
  [75, 'Re', 'Renio', 'Rhenium', 'Rhénium', 'Rênio', 186.21, 'transition-metal', 7, 6, 6, 7, 'solid', 1.90, '[Xe] 4f14 5d5 6s2', [2, 8, 18, 32, 13, 2], 3459, 5869, 21.02, 7.833, 188, '+4, +7', 'Walter Noddack & Ida Tacke', '1925', '#2563EB'],
  [76, 'Os', 'Osmio', 'Osmium', 'Osmium', 'Ósmio', 190.23, 'transition-metal', 8, 6, 6, 8, 'solid', 2.20, '[Xe] 4f14 5d6 6s2', [2, 8, 18, 32, 14, 2], 3306, 5285, 22.59, 8.438, 185, '+4, +8', 'Smithson Tennant', '1803', '#1E40AF'],
  [77, 'Ir', 'Iridio', 'Iridium', 'Iridium', 'Irídio', 192.22, 'transition-metal', 9, 6, 6, 9, 'solid', 2.20, '[Xe] 4f14 5d7 6s2', [2, 8, 18, 32, 15, 2], 2719, 4403, 22.56, 8.967, 180, '+3, +4', 'Smithson Tennant', '1803', '#1E3A8A'],
  [78, 'Pt', 'Platino', 'Platinum', 'Platine', 'Platina', 195.08, 'transition-metal', 10, 6, 6, 10, 'solid', 2.28, '[Xe] 4f14 5d9 6s1', [2, 8, 18, 32, 17, 1], 2041.4, 4098, 21.45, 8.959, 177, '+2, +4', 'Antonio de Ulloa', '1735', '#CBD5E1'],
  [79, 'Au', 'Oro', 'Gold', 'Or', 'Ouro', 196.97, 'transition-metal', 11, 6, 6, 11, 'solid', 2.54, '[Xe] 4f14 5d10 6s1', [2, 8, 18, 32, 18, 1], 1337.33, 3243, 19.30, 9.226, 174, '+1, +3', 'Antigüedad', 'Antigüedad', '#FACC15'],
  [80, 'Hg', 'Mercurio', 'Mercury', 'Mercure', 'Mercúrio', 200.59, 'transition-metal', 12, 6, 6, 12, 'liquid', 2.00, '[Xe] 4f14 5d10 6s2', [2, 8, 18, 32, 18, 2], 234.32, 629.88, 13.534, 10.438, 171, '+1, +2', 'Antigüedad', 'Antigüedad', '#94A3B8'],
  [81, 'Tl', 'Talio', 'Thallium', 'Thallium', 'Tálio', 204.38, 'post-transition', 13, 6, 6, 13, 'solid', 1.62, '[Xe] 4f14 5d10 6s2 6p1', [2, 8, 18, 32, 18, 3], 577, 1746, 11.85, 6.108, 156, '+1, +3', 'William Crookes', '1861', '#92400E'],
  [82, 'Pb', 'Plomo', 'Lead', 'Plomb', 'Chumbo', 207.2, 'post-transition', 14, 6, 6, 14, 'solid', 2.33, '[Xe] 4f14 5d10 6s2 6p2', [2, 8, 18, 32, 18, 4], 600.61, 2022, 11.34, 7.417, 154, '+2, +4', 'Antigüedad', 'Antigüedad', '#475569'],
  [83, 'Bi', 'Bismuto', 'Bismuth', 'Bismuth', 'Bismuto', 208.98, 'post-transition', 15, 6, 6, 15, 'solid', 2.02, '[Xe] 4f14 5d10 6s2 6p3', [2, 8, 18, 32, 18, 5], 544.7, 1837, 9.78, 7.286, 143, '+3, +5', 'Claude François Geoffroy', '1753', '#A855F7'],
  [84, 'Po', 'Polonio', 'Polonium', 'Polonium', 'Polônio', 209, 'post-transition', 16, 6, 6, 16, 'solid', 2.00, '[Xe] 4f14 5d10 6s2 6p4', [2, 8, 18, 32, 18, 6], 527, 1235, 9.196, 8.417, 135, '+2, +4', 'Marie & Pierre Curie', '1898', '#B45309'],
  [85, 'At', 'Astato', 'Astatine', 'Astate', 'Astato', 210, 'metalloid', 17, 6, 6, 17, 'solid', 2.20, '[Xe] 4f14 5d10 6s2 6p5', [2, 8, 18, 32, 18, 7], 575, 610, 7, 9.318, 127, '-1, +1', 'Dale R. Corson', '1940', '#6B7280'],
  [86, 'Rn', 'Radón', 'Radon', 'Radon', 'Radônio', 222, 'noble-gas', 18, 6, 6, 18, 'gas', 2.20, '[Xe] 4f14 5d10 6s2 6p6', [2, 8, 18, 32, 18, 8], 202, 211.5, 0.00973, 10.748, 120, '0, +2', 'Friedrich Ernst Dorn', '1900', '#0EA5E9'],
  [87, 'Fr', 'Francio', 'Francium', 'Francium', 'Frâncio', 223, 'alkali-metal', 1, 7, 7, 1, 'solid', 0.70, '[Rn] 7s1', [2, 8, 18, 32, 18, 8, 1], 300, 950, 1.87, 4.073, 348, '+1', 'Marguerite Perey', '1939', '#5B21B6'],
  [88, 'Ra', 'Radio', 'Radium', 'Radium', 'Rádio', 226, 'alkaline-earth', 2, 7, 7, 2, 'solid', 0.90, '[Rn] 7s2', [2, 8, 18, 32, 18, 8, 2], 973, 2010, 5.5, 5.278, 283, '+2', 'Marie & Pierre Curie', '1898', '#166534'],
  [89, 'Ac', 'Actinio', 'Actinium', 'Actinium', 'Actínio', 227, 'actinide', 3, 7, 10, 4, 'solid', 1.10, '[Rn] 6d1 7s2', [2, 8, 18, 32, 18, 9, 2], 1323, 3471, 10, 5.17, 195, '+3', 'Friedrich Oskar Giesel', '1902', '#38BDF8'],
  [90, 'Th', 'Torio', 'Thorium', 'Thorium', 'Tório', 232.04, 'actinide', 3, 7, 10, 5, 'solid', 1.30, '[Rn] 6d2 7s2', [2, 8, 18, 32, 18, 10, 2], 2115, 5061, 11.7, 6.307, 180, '+4', 'Jöns Jacob Berzelius', '1828', '#0284C7'],
  [91, 'Pa', 'Protactinio', 'Protactinium', 'Protactinium', 'Protactínio', 231.04, 'actinide', 3, 7, 10, 6, 'solid', 1.50, '[Rn] 5f2 6d1 7s2', [2, 8, 18, 32, 20, 9, 2], 1841, 4300, 15.37, 5.89, 180, '+5', 'Kasimir Fajans', '1913', '#0369A1'],
  [92, 'U', 'Uranio', 'Uranium', 'Uranium', 'Urânio', 238.03, 'actinide', 3, 7, 10, 7, 'solid', 1.38, '[Rn] 5f3 6d1 7s2', [2, 8, 18, 32, 21, 9, 2], 1405.3, 4404, 19.1, 6.194, 175, '+4, +6', 'Martin Heinrich Klaproth', '1789', '#0EA5E9'],
  [93, 'Np', 'Neptunio', 'Neptunium', 'Neptunium', 'Netúnio', 237, 'actinide', 3, 7, 10, 8, 'solid', 1.36, '[Rn] 5f4 6d1 7s2', [2, 8, 18, 32, 22, 9, 2], 912, 4447, 20.45, 6.266, 175, '+5', 'Edwin McMillan & Philip Abelson', '1940', '#2563EB'],
  [94, 'Pu', 'Plutonio', 'Plutonium', 'Plutonium', 'Plutônio', 244, 'actinide', 3, 7, 10, 9, 'solid', 1.28, '[Rn] 5f6 7s2', [2, 8, 18, 32, 24, 8, 2], 912.5, 3505, 19.816, 6.026, 175, '+3, +4, +6', 'Glenn T. Seaborg', '1940', '#4F46E5'],
  [95, 'Am', 'Americio', 'Americium', 'Américium', 'Amerício', 243, 'actinide', 3, 7, 10, 10, 'solid', 1.13, '[Rn] 5f7 7s2', [2, 8, 18, 32, 25, 8, 2], 1449, 2880, 12, 5.974, 175, '+3', 'Glenn T. Seaborg', '1944', '#6366F1'],
  [96, 'Cm', 'Curio', 'Curium', 'Curium', 'Cúrio', 247, 'actinide', 3, 7, 10, 11, 'solid', 1.28, '[Rn] 5f7 6d1 7s2', [2, 8, 18, 32, 25, 9, 2], 1613, 3383, 13.51, 5.991, 176, '+3', 'Glenn T. Seaborg', '1944', '#7C3AED'],
  [97, 'Bk', 'Berkelio', 'Berkelium', 'Berkélium', 'Berquélio', 247, 'actinide', 3, 7, 10, 12, 'solid', 1.30, '[Rn] 5f9 7s2', [2, 8, 18, 32, 27, 8, 2], 1259, 2900, 14.78, 6.198, 176, '+3, +4', 'Stanley G. Thompson', '1949', '#9333EA'],
  [98, 'Cf', 'Californio', 'Californium', 'Californium', 'Califórnio', 251, 'actinide', 3, 7, 10, 13, 'solid', 1.30, '[Rn] 5f10 7s2', [2, 8, 18, 32, 28, 8, 2], 1173, 1743, 15.1, 6.282, 176, '+3', 'Glenn T. Seaborg', '1950', '#A855F7'],
  [99, 'Es', 'Einstenio', 'Einsteinium', 'Einsteinium', 'Einstênio', 252, 'actinide', 3, 7, 10, 14, 'solid', 1.30, '[Rn] 5f11 7s2', [2, 8, 18, 32, 29, 8, 2], 1133, 1269, 8.84, 6.42, 176, '+3', 'Albert Ghiorso', '1952', '#C026D3'],
  [100, 'Fm', 'Fermio', 'Fermium', 'Fermium', 'Férmio', 257, 'actinide', 3, 7, 10, 15, 'solid', 1.30, '[Rn] 5f12 7s2', [2, 8, 18, 32, 30, 8, 2], 1800, null, 9.7, 6.50, null, '+3', 'Albert Ghiorso', '1952', '#D946EF'],
  [101, 'Md', 'Mendelevio', 'Mendelevium', 'Mendélévium', 'Mendelévio', 258, 'actinide', 3, 7, 10, 16, 'solid', 1.30, '[Rn] 5f13 7s2', [2, 8, 18, 32, 31, 8, 2], 1100, null, 10.3, 6.58, null, '+2, +3', 'Albert Ghiorso', '1955', '#DB2777'],
  [102, 'No', 'Nobelio', 'Nobelium', 'Nobélium', 'Nobélio', 259, 'actinide', 3, 7, 10, 17, 'solid', 1.30, '[Rn] 5f14 7s2', [2, 8, 18, 32, 32, 8, 2], 1100, null, 9.9, 6.65, null, '+2, +3', 'Instituto Nobel de Física', '1957', '#E11D48'],
  [103, 'Lr', 'Lawrencio', 'Lawrencium', 'Lawrencium', 'Laurêncio', 266, 'actinide', 3, 7, 10, 18, 'solid', 1.30, '[Rn] 5f14 7s2 7p1', [2, 8, 18, 32, 32, 8, 3], 1900, null, 15.6, 4.90, null, '+3', 'Albert Ghiorso', '1961', '#F43F5E'],
  [104, 'Rf', 'Rutherfordio', 'Rutherfordium', 'Rutherfordium', 'Rutherfórdio', 267, 'transition-metal', 4, 7, 7, 4, 'solid', null, '[Rn] 5f14 6d2 7s2', [2, 8, 18, 32, 32, 10, 2], 2400, 5800, 23.2, 6.01, null, '+4', 'JINR / LBNL', '1964', '#64748B'],
  [105, 'Db', 'Dubnio', 'Dubnium', 'Dubnium', 'Dúbnio', 268, 'transition-metal', 5, 7, 7, 5, 'solid', null, '[Rn] 5f14 6d3 7s2', [2, 8, 18, 32, 32, 11, 2], null, null, 29.3, null, null, '+5', 'JINR / LBNL', '1967', '#64748B'],
  [106, 'Sg', 'Seaborgio', 'Seaborgium', 'Seaborgium', 'Seabórgio', 269, 'transition-metal', 6, 7, 7, 6, 'solid', null, '[Rn] 5f14 6d4 7s2', [2, 8, 18, 32, 32, 12, 2], null, null, 35.0, null, null, '+6', 'LBNL', '1974', '#64748B'],
  [107, 'Bh', 'Bohrio', 'Bohrium', 'Bohrium', 'Bóhrio', 270, 'transition-metal', 7, 7, 7, 7, 'solid', null, '[Rn] 5f14 6d5 7s2', [2, 8, 18, 32, 32, 13, 2], null, null, 37.1, null, null, '+7', 'GSI Darmstadt', '1981', '#64748B'],
  [108, 'Hs', 'Hasio', 'Hassium', 'Hassium', 'Hássio', 277, 'transition-metal', 8, 7, 7, 8, 'solid', null, '[Rn] 5f14 6d6 7s2', [2, 8, 18, 32, 32, 14, 2], null, null, 40.7, null, null, '+8', 'GSI Darmstadt', '1984', '#64748B'],
  [109, 'Mt', 'Meitnerio', 'Meitnerium', 'Meitnérium', 'Meitnério', 278, 'unknown', 9, 7, 7, 9, 'solid', null, '[Rn] 5f14 6d7 7s2', [2, 8, 18, 32, 32, 15, 2], null, null, 37.4, null, null, 'Desconocido', 'GSI Darmstadt', '1982', '#94A3B8'],
  [110, 'Ds', 'Darmstatio', 'Darmstadtium', 'Darmstadtium', 'Darmstádtio', 281, 'unknown', 10, 7, 7, 10, 'solid', null, '[Rn] 5f14 6d8 7s2', [2, 8, 18, 32, 32, 16, 2], null, null, 34.8, null, null, 'Desconocido', 'GSI Darmstadt', '1994', '#94A3B8'],
  [111, 'Rg', 'Roentgenio', 'Roentgenium', 'Roentgenium', 'Roentgênio', 282, 'unknown', 11, 7, 7, 11, 'solid', null, '[Rn] 5f14 6d9 7s2', [2, 8, 18, 32, 32, 17, 2], null, null, 28.7, null, null, 'Desconocido', 'GSI Darmstadt', '1994', '#94A3B8'],
  [112, 'Cn', 'Copernicio', 'Copernicium', 'Copernicium', 'Copernício', 285, 'unknown', 12, 7, 7, 12, 'solid', null, '[Rn] 5f14 6d10 7s2', [2, 8, 18, 32, 32, 18, 2], null, 357, 23.7, null, null, '+2', 'GSI Darmstadt', '1996', '#94A3B8'],
  [113, 'Nh', 'Nihonio', 'Nihonium', 'Nihonium', 'Nihônio', 286, 'unknown', 13, 7, 7, 13, 'solid', null, '[Rn] 5f14 6d10 7s2 7p1', [2, 8, 18, 32, 32, 18, 3], 700, 1430, 16, null, null, '+1', 'RIKEN', '2004', '#94A3B8'],
  [114, 'Fl', 'Flerovio', 'Flerovium', 'Flérovium', 'Fleróvio', 289, 'unknown', 14, 7, 7, 14, 'solid', null, '[Rn] 5f14 6d10 7s2 7p2', [2, 8, 18, 32, 32, 18, 4], 200, 380, 14, null, null, '+2', 'JINR / LLNL', '1998', '#94A3B8'],
  [115, 'Mc', 'Moscovio', 'Moscovium', 'Moscovium', 'Moscóvio', 290, 'unknown', 15, 7, 7, 15, 'solid', null, '[Rn] 5f14 6d10 7s2 7p3', [2, 8, 18, 32, 32, 18, 5], 670, 1400, 13.5, null, null, '+1, +3', 'JINR / LLNL', '2003', '#94A3B8'],
  [116, 'Lv', 'Livermorio', 'Livermorium', 'Livermorium', 'Livermório', 293, 'unknown', 16, 7, 7, 16, 'solid', null, '[Rn] 5f14 6d10 7s2 7p4', [2, 8, 18, 32, 32, 18, 6], 709, 1085, 12.9, null, null, '+2', 'JINR / LLNL', '2000', '#94A3B8'],
  [117, 'Ts', 'Teneso', 'Tennessine', 'Tennesse', 'Tenessino', 294, 'unknown', 17, 7, 7, 17, 'solid', null, '[Rn] 5f14 6d10 7s2 7p5', [2, 8, 18, 32, 32, 18, 7], 723, 883, 7.2, null, null, '-1, +1, +3', 'JINR / ORNL', '2010', '#94A3B8'],
  [118, 'Og', 'Oganesón', 'Oganesson', 'Oganesson', 'Oganessônio', 294, 'unknown', 18, 7, 7, 18, 'solid', null, '[Rn] 5f14 6d10 7s2 7p6', [2, 8, 18, 32, 32, 18, 8], 325, 450, 5.0, null, null, '0, +2', 'JINR / LLNL', '2002', '#94A3B8'],
];

export const ELEMENTS: ChemicalElement[] = RAW_ELEMENTS.map((e) => ({
  number: e[0],
  symbol: e[1],
  names: { es: e[2], en: e[3], fr: e[4], pt: e[5] },
  atomicMass: e[6],
  category: e[7],
  block: getElementBlock(e[0], e[8], e[7]),
  group: e[8],
  period: e[9],
  gridRow: e[10],
  gridCol: e[11],
  stateAtSTP: e[12],
  electronegativity: e[13],
  electronConfiguration: e[14],
  shells: e[15],
  meltingPointK: e[16],
  boilingPointK: e[17],
  density: e[18],
  ionizationEnergyEV: e[19],
  atomicRadiusPm: e[20],
  oxidationStates: e[21],
  discoveredBy: e[22],
  yearDiscovered: e[23],
  cpkHex: e[24],
}));

export const ELEMENT_BY_SYMBOL: Record<string, ChemicalElement> = Object.fromEntries(
  ELEMENTS.map((el) => [el.symbol, el])
);

export const ELEMENT_BY_NUMBER: Record<number, ChemicalElement> = Object.fromEntries(
  ELEMENTS.map((el) => [el.number, el])
);

export function getStateAtTemperature(el: ChemicalElement, tempK: number): MatterState {
  if (Math.abs(tempK - 298) < 1) return el.stateAtSTP;
  const mp = el.meltingPointK;
  const bp = el.boilingPointK;
  if (bp !== null && tempK >= bp) return 'gas';
  if (mp !== null && tempK >= mp) return 'liquid';
  if (mp !== null && tempK < mp) return 'solid';
  return el.stateAtSTP;
}
