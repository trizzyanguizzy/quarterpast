// What goes in the machines. Prices include sales tax. kind: s = snack rows, d = drink rows.
export const SNACKS = [
  { id: 'salt', name: 'Salted chips', price: 1.5, kind: 's', tags: ['salty'], art: ['bag', '#3E9C94', '#FFD98A', 'chip'] },
  { id: 'bbq', name: 'Barbecue chips', price: 1.5, kind: 's', tags: ['salty'], art: ['bag', '#8E2A1C', '#FFD25E', 'flame'] },
  { id: 'nacho', name: 'Nacho corn chips', price: 1.5, kind: 's', tags: ['salty'], art: ['bag', '#F07F22', '#FFF3CF', 'tri'] },
  { id: 'pretzel', name: 'Pretzel twists', price: 1.5, kind: 's', tags: ['salty', 'lighter'], art: ['bag', '#2B6FB3', '#FFFFFF', 'twist'] },
  { id: 'popcorn', name: 'White cheddar popcorn', price: 1.75, kind: 's', tags: ['salty', 'lighter'], art: ['bag', '#FFF8E2', '#C22138', 'pop'] },
  { id: 'crackers', name: 'Peanut butter crackers', price: 1.25, kind: 's', tags: ['salty'], art: ['pack', '#F2A13A', '#7A3B12', 'square'] },
  { id: 'trail', name: 'Trail mix', price: 2.25, kind: 's', tags: ['lighter'], art: ['bag', '#4E7F3B', '#FFE9A8', 'mix'] },
  { id: 'almond', name: 'Roasted almonds', price: 2.5, kind: 's', tags: ['salty', 'lighter', 'protein'], art: ['bag', '#1F5C99', '#F1C27A', 'nut'] },
  { id: 'jerky', name: 'Beef jerky', price: 3.75, kind: 's', tags: ['salty', 'protein'], art: ['bag', '#3A2118', '#E05A3A', 'strip'] },
  { id: 'protein', name: 'Protein bar', price: 3.25, kind: 's', tags: ['protein', 'lighter', 'sweet'], art: ['bar', '#15356B', '#9FE0D0', 'bolt'] },
  { id: 'peanut', name: 'Peanut caramel bar', price: 2.25, kind: 's', tags: ['sweet'], art: ['bar', '#6B3517', '#FFFFFF', 'nut'] },
  { id: 'choc', name: 'Milk chocolate bar', price: 2.25, kind: 's', tags: ['sweet'], art: ['bar', '#7D1F3D', '#F6D9A8', 'square'] },
  { id: 'cookie', name: 'Chocolate chip cookies', price: 1.75, kind: 's', tags: ['sweet'], art: ['pack', '#4B7A52', '#E0A45A', 'cookie'] },
  { id: 'fruit', name: 'Fruit snacks', price: 1.5, kind: 's', tags: ['sweet'], art: ['bag', '#D93A78', '#FFE36E', 'berry'] },
  { id: 'gum', name: 'Mint gum', price: 2.25, kind: 's', tags: ['sweet'], art: ['gum', '#1E9B8A', '#FFFFFF', 'leaf'] },
  { id: 'water', name: 'Cold water', price: 1.25, kind: 'd', tags: ['lighter'], art: ['bottle', '#BFE6F5', '#2B7FBF', 'drop'] },
  { id: 'cola', name: 'Cola', price: 1.5, kind: 'd', tags: ['caffeine', 'sweet'], art: ['can', '#6B2A1A', '#F3C98B', 'fizz'] },
  { id: 'diet', name: 'Diet cola', price: 1.5, kind: 'd', tags: ['caffeine', 'lighter'], art: ['can', '#F0E2CF', '#6B2A1A', 'fizz'] },
  { id: 'lemon', name: 'Lemon-lime soda', price: 1.5, kind: 'd', tags: ['sweet'], art: ['can', '#2F9E44', '#F8F06A', 'lemon'] },
  { id: 'fizz', name: 'Berry sparkling water', price: 1.5, kind: 'd', tags: ['lighter'], art: ['can', '#F3E9FB', '#8B4FB5', 'berry'] },
  { id: 'sport', name: 'Orange sports drink', price: 2.5, kind: 'd', tags: ['sweet'], art: ['bottle', '#FF9A3D', '#1B3F8B', 'bolt'] },
  { id: 'energy', name: 'Energy drink', price: 3.75, kind: 'd', tags: ['caffeine'], art: ['tall', '#4B2A78', '#FFB23E', 'bolt'] },
  { id: 'zero', name: 'Zero sugar energy drink', price: 3.75, kind: 'd', tags: ['caffeine', 'lighter'], art: ['tall', '#EEF1F3', '#3D8BD4', 'bolt'] },
  { id: 'coffee', name: 'Iced coffee', price: 3.75, kind: 'd', tags: ['caffeine', 'sweet'], art: ['bottle', '#7A4B2A', '#F6E5CE', 'bean'] },
];
export const byId = Object.fromEntries(SNACKS.map(s => [s.id, s]));
export const PRESETS = {
  crowd: ['Crowd pleaser', ['salt', 'bbq', 'nacho', 'pretzel', 'choc', 'peanut', 'cookie', 'crackers', 'protein', 'trail', 'fruit', 'gum', 'cola', 'cola', 'diet', 'lemon', 'water', 'water', 'energy', 'coffee']],
  light: ['Lighter', ['pretzel', 'popcorn', 'almond', 'trail', 'protein', 'protein', 'almond', 'popcorn', 'jerky', 'crackers', 'fruit', 'gum', 'water', 'water', 'fizz', 'fizz', 'diet', 'zero', 'zero', 'coffee']],
  night: ['Night shift', ['salt', 'nacho', 'jerky', 'jerky', 'peanut', 'choc', 'protein', 'almond', 'bbq', 'crackers', 'cookie', 'gum', 'energy', 'energy', 'zero', 'coffee', 'coffee', 'cola', 'sport', 'water']],
};
