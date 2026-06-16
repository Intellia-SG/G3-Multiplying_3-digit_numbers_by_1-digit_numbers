// ──────────────────────────────────────────────────
// World Configuration (10 Countries)
// ──────────────────────────────────────────────────

export const WORLD_CONFIG = [
  { id: 0, country: 'USA', character: 'John', business: 'Liberty Cookie Factory', emoji: '🍪', container: 'box', object: 'cookies', difficulty: 1 },
  { id: 1, country: 'United Kingdom', character: 'Sarah', business: 'Thames Toy Workshop', emoji: '🚗', container: 'crate', object: 'toy cars', difficulty: 1 },
  { id: 2, country: 'Japan', character: 'Yuki', business: 'Sakura Origami Studio', emoji: '🕊️', container: 'basket', object: 'origami cranes', difficulty: 2 },
  { id: 3, country: 'India', character: 'Priya', business: 'Mumbai Spice Bazaar', emoji: '🫙', container: 'shelf', object: 'spice jars', difficulty: 2 },
  { id: 4, country: 'Brazil', character: 'Lucas', business: 'Rio Fruit Market', emoji: '🥭', container: 'truck', object: 'mangoes', difficulty: 2 },
  { id: 5, country: 'Egypt', character: 'Aisha', business: 'Cairo Lantern Workshop', emoji: '🕯️', container: 'crate', object: 'lanterns', difficulty: 3 },
  { id: 6, country: 'Australia', character: 'Liam', business: 'Sydney Surfboard Shop', emoji: '🏄', container: 'rack', object: 'surfboards', difficulty: 3 },
  { id: 7, country: 'Mexico', character: 'Carlos', business: 'Mexico City Taco Fiesta', emoji: '🌮', container: 'tray', object: 'tacos', difficulty: 3 },
  { id: 8, country: 'France', character: 'Emma', business: 'Paris Boulangerie', emoji: '🥖', container: 'bag', object: 'baguettes', difficulty: 3 },
  { id: 9, country: 'Kenya', character: 'Mike & Fatima', business: 'Nairobi Safari Supply Lodge', emoji: '🎒', container: 'bin', object: 'supplies', difficulty: 3 }, // Mixed review
];

export const getCountryContext = (worldIndex) => {
  return WORLD_CONFIG[Math.min(worldIndex, 9)];
};
