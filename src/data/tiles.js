import fieldImage from './images/field.png';
import treeImage from './images/tree.png';
import waterImage from './images/water.png';
import mountainImage from './images/mountain.png';
import buildingImage from './images/building.png';

const tiles = {
  field: {
    color: '#e3b620', shade: '#bf6211', accent: '#e8d964', name: 'field',
    imageSrc: fieldImage,
  },
  wood: {color: '#89572b', shade: '#411e01', accent: ''},
  tree: {
    color: '#86911e', shade: '#3f3e0e', accent: '#b4c353',
    name: 'tree', imageSrc: treeImage,
  },
  water: {
    color: '#1e7c89', shade: '#04343b', accent: '#08b6c2',
    name: 'water', imageSrc: waterImage,
  },
  mountain: {
    color: '#727272', shade: '#312f24', accent: '#a2a39e',
    name: 'mountain', imageSrc: mountainImage,
  },
  building: {
    color: '#bb1f12', shade: '#570501', accent: '#f4625c',
    name: 'building', imageSrc: buildingImage,
  },
};

export default tiles;
