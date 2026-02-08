import tiles from './tiles.js';

const cards = {
  vulture: {
    name: 'Vulture', tile: 'mountain', points: [5, 11],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 2}, grid: [
      {row: 0, column: 0, height: 0, tile: 'field'},
      {row: 1, column: 1, height: 0, tile: 'mountain'},
      {row: 1, column: 1, height: 1, tile: 'mountain'},
      {row: 1, column: 1, height: 2, tile: 'mountain'},
    ],
  },
  wolf: {
    name: 'Wolf', tile: 'tree', points: [4, 10, 16],
    rows: 3, columns: 2, animal: {row: 1, column: 1, height: 2}, grid: [
      {row: 0, column: 0, height: 0, tile: 'field'},
      {row: 2, column: 0, height: 0, tile: 'field'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'wood'},
      {row: 1, column: 1, height: 2, tile: 'tree'},
    ],
  },
  fish: {
    name: 'Fish', tile: 'water', points: [3, 6, 10, 15],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'mountain'},
      {row: 0, column: 0, height: 1, tile: 'mountain'},
      {row: 0, column: 0, height: 2, tile: 'mountain'},
      {row: 1, column: 1, height: 0, tile: 'water'},
    ],
  },
  raven: {
    name: 'Raven', tile: 'field', points: [5, 10, 17],
    rows: 3, columns: 3, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 2, column: 0, height: 0, tile: 'wood'},
      {row: 2, column: 0, height: 1, tile: 'building'},
      {row: 1, column: 1, height: 0, tile: 'field'},
      {row: 2, column: 2, height: 0, tile: 'wood'},
      {row: 2, column: 2, height: 1, tile: 'building'},
    ],
  },
  duck: {
    name: 'Duck', tile: 'water', points: [2, 4, 8, 13],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'wood'},
      {row: 0, column: 0, height: 1, tile: 'building'},
      {row: 1, column: 1, height: 0, tile: 'water'},
    ],
  },
  peacock: {
    name: 'Peacock', tile: 'building', points: [5, 10, 17],
    rows: 3, columns: 3, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 2, column: 0, height: 0, tile: 'water'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'building'},
      {row: 2, column: 2, height: 0, tile: 'water'},
    ],
  },
  koala: {
    name: 'Koala', tile: 'tree', points: [3, 6, 10, 15],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 0, column: 0, height: 0, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'tree'},
    ],
  },
  panther: {
    name: 'Panther', tile: 'field', points: [5, 11],
    rows: 3, columns: 3, animal: {row: 2, column: 2, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'wood'},
      {row: 0, column: 0, height: 1, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'tree'},
      {row: 2, column: 2, height: 0, tile: 'field'},
    ],
  },
  snowfox: {
    name: 'Snow Fox', tile: 'field', points: [5, 10, 17],
    rows: 3, columns: 3, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 2, column: 0, height: 0, tile: 'wood'},
      {row: 2, column: 0, height: 1, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'field'},
      {row: 2, column: 2, height: 0, tile: 'wood'},
      {row: 2, column: 2, height: 1, tile: 'tree'},
    ],
  },
  alpaca: {
    name: 'Alpaca', tile: 'field', points: [5, 12],
    rows: 3, columns: 3, animal: {row: 2, column: 2, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'mountain'},
      {row: 0, column: 0, height: 1, tile: 'mountain'},
      {row: 1, column: 1, height: 0, tile: 'field'},
      {row: 2, column: 2, height: 0, tile: 'field'},
    ],
  },
  bat: {
    name: 'Bat', tile: 'mountain', points: [3, 6, 10, 15],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'wood'},
      {row: 0, column: 0, height: 1, tile: 'wood'},
      {row: 0, column: 0, height: 2, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'mountain'},
    ],
  },
  squirrel: {
    name: 'Squirrel', tile: 'building', points: [4, 9, 15],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 0, column: 0, height: 0, tile: 'wood'},
      {row: 0, column: 0, height: 1, tile: 'wood'},
      {row: 0, column: 0, height: 2, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'building'},
    ],
  },
  parrot: {
    name: 'Parrot', tile: 'tree', points: [4, 9, 14],
    rows: 3, columns: 2, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 0, column: 0, height: 0, tile: 'water'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'tree'},
      {row: 2, column: 0, height: 0, tile: 'water'},
    ],
  },
  frog: {
    name: 'Frog', tile: 'water', points: [2, 4, 6, 10, 15],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'water'},
    ],
  },
  baboon: {
    name: 'Baboon', tile: 'mountain', points: [5, 11],
    rows: 3, columns: 2, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 0, column: 0, height: 0, tile: 'water'},
      {row: 1, column: 1, height: 0, tile: 'mountain'},
      {row: 1, column: 1, height: 1, tile: 'mountain'},
      {row: 2, column: 0, height: 0, tile: 'water'},
    ],
  },
  bear: {
    name: 'Bear', tile: 'tree', points: [5, 11],
    rows: 3, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'mountain'},
      {row: 0, column: 0, height: 1, tile: 'mountain'},
      {row: 1, column: 1, height: 0, tile: 'tree'},
      {row: 2, column: 0, height: 0, tile: 'mountain'},
      {row: 2, column: 0, height: 1, tile: 'mountain'},
    ],
  },
  raccoon: {
    name: 'Raccoon', tile: 'field', points: [6, 12],
    rows: 4, columns: 3, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 2, column: 0, height: 0, tile: 'water'},
      {row: 1, column: 1, height: 0, tile: 'field'},
      {row: 3, column: 1, height: 0, tile: 'water'},
      {row: 2, column: 2, height: 0, tile: 'water'},
    ],
  },
  flamingo: {
    name: 'Flamingo', tile: 'water', points: [4, 10, 16],
    rows: 3, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'field'},
      {row: 1, column: 1, height: 0, tile: 'water'},
      {row: 2, column: 0, height: 0, tile: 'field'},
    ],
  },
  hedgehog: {
    name: 'Hedgehog', tile: 'building', points: [5, 12],
    rows: 3, columns: 2, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 0, column: 0, height: 0, tile: 'wood'},
      {row: 0, column: 0, height: 1, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'building'},
      {row: 2, column: 0, height: 0, tile: 'wood'},
      {row: 2, column: 0, height: 1, tile: 'tree'},
    ],
  },
  boar: {
    name: 'Boar', tile: 'tree', points: [4, 8, 13],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 0, column: 0, height: 0, tile: 'wood'},
      {row: 0, column: 0, height: 1, tile: 'building'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'tree'},
    ],
  },
  rabbit: {
    name: 'Rabbit', tile: 'tree', points: [5, 10, 17],
    rows: 3, columns: 3, animal: {row: 2, column: 2, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'wood'},
      {row: 0, column: 0, height: 1, tile: 'building'},
      {row: 1, column: 1, height: 0, tile: 'tree'},
      {row: 2, column: 2, height: 0, tile: 'tree'},
    ],
  },
  otter: {
    name: 'Otter', tile: 'water', points: [5, 10, 16],
    rows: 3, columns: 3, animal: {row: 2, column: 2, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'tree'},
      {row: 2, column: 2, height: 0, tile: 'water'},
    ],
  },
  desertfox: {
    name: 'Desert Fox', tile: 'mountain', points: [4, 9, 16],
    rows: 3, columns: 3, animal: {row: 2, column: 2, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'field'},
      {row: 1, column: 1, height: 0, tile: 'mountain'},
      {row: 2, column: 2, height: 0, tile: 'mountain'},
    ],
  },
  meerkat: {
    name: 'Meerkat', tile: 'mountain', points: [2, 5, 9, 14],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'field'},
      {row: 1, column: 1, height: 0, tile: 'mountain'},
    ],
  },
  bumblebee: {
    name: 'Bumblebee', tile: 'tree', points: [8, 18],
    rows: 4, columns: 3, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 2, column: 0, height: 0, tile: 'field'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'tree'},
      {row: 3, column: 1, height: 0, tile: 'field'},
      {row: 2, column: 2, height: 0, tile: 'field'},
    ],
  },
  ladybug: {
    name: 'Ladybug', tile: 'field', points: [2, 5, 8, 12, 17],
    rows: 2, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'field'},
    ],
  },
  crocodile: {
    name: 'Crocodile', tile: 'water', points: [4, 9, 15],
    rows: 3, columns: 3, animal: {row: 2, column: 2, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'wood'},
      {row: 0, column: 0, height: 1, tile: 'wood'},
      {row: 0, column: 0, height: 2, tile: 'tree'},
      {row: 1, column: 1, height: 0, tile: 'water'},
      {row: 2, column: 2, height: 0, tile: 'water'},
    ],
  },
  kingfisher: {
    name: 'Kingfisher', tile: 'tree', points: [5, 11, 18],
    rows: 3, columns: 3, animal: {row: 1, column: 1, height: 2}, grid: [
      {row: 2, column: 0, height: 0, tile: 'water'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'wood'},
      {row: 1, column: 1, height: 2, tile: 'tree'},
      {row: 2, column: 2, height: 0, tile: 'water'},
    ],
  },
  ray: {
    name: 'Ray', tile: 'water', points: [4, 10, 16],
    rows: 3, columns: 2, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 0, column: 0, height: 0, tile: 'mountain'},
      {row: 1, column: 1, height: 0, tile: 'water'},
      {row: 2, column: 0, height: 0, tile: 'mountain'},
    ],
  },
  penguin: {
    name: 'Penguin', tile: 'mountain', points: [4, 10, 16],
    rows: 3, columns: 3, animal: {row: 1, column: 1, height: 0}, grid: [
      {row: 2, column: 0, height: 0, tile: 'water'},
      {row: 1, column: 1, height: 0, tile: 'mountain'},
      {row: 2, column: 2, height: 0, tile: 'water'},
    ],
  },
  mouse: {
    name: 'Mouse', tile: 'building', points: [5, 10, 17],
    rows: 3, columns: 3, animal: {row: 1, column: 1, height: 1}, grid: [
      {row: 2, column: 0, height: 0, tile: 'field'},
      {row: 1, column: 1, height: 0, tile: 'wood'},
      {row: 1, column: 1, height: 1, tile: 'building'},
      {row: 2, column: 2, height: 0, tile: 'field'},
    ],
  },
  lizard: {
    name: 'Lizard', tile: 'building', points: [5, 10, 16],
    rows: 3, columns: 3, animal: {row: 2, column: 2, height: 2}, grid: [
      {row: 0, column: 0, height: 0, tile: 'field'},
      {row: 1, column: 1, height: 0, tile: 'field'},
      {row: 2, column: 2, height: 0, tile: 'wood'},
      {row: 2, column: 2, height: 1, tile: 'building'},
    ],
  },
};

for (const c of Object.values(cards)) {
  c.tile = tiles[c.tile];
  for (const g of Object.values(c.grid)) {
    g.tile = tiles[g.tile];
  }
}

export default cards;
