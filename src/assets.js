import tiles from './data/tiles.js';
import cards from './data/cards.js';

const loadImage = (src) => {
  return new Promise((resolve, reject) => {
    if (!src) resolve(undefined);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image at ${src}`));
    img.src = src;
  });
};

export async function loadAssets() {
  const promises = Object.values(tiles)
    .map(tile => loadImage(tile.imageSrc).then(img => tile.image = img));
  await Promise.all(promises);
  return {tiles: tiles, cards: cards};
}
