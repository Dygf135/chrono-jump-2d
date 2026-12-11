// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 440,
  playerSpeed: 6.3,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Hyper Arc', orbs: 12, orbSpeed: 3.0, spawnRate: 1.05 },
  { id: 2, name: 'Pulse Wave', orbs: 16, orbSpeed: 3.6, spawnRate: 1.3 },
  { id: 3, name: 'Zenith Orbit', orbs: 20, orbSpeed: 4.3, spawnRate: 1.55 },
  { id: 4, name: 'Drift Peak', orbs: 24, orbSpeed: 5.0, spawnRate: 1.85 },
  { id: 5, name: 'Apex Drift', orbs: 28, orbSpeed: 5.5, spawnRate: 2.0 },
];
