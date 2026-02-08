import fieldImage from './images/field.png';
import treeImage from './images/tree.png';
import waterImage from './images/water.png';
import mountainImage from './images/mountain.png';
import buildingImage from './images/building.png';

const tiles = {
  water: {
    color: '#007a85', shade: '#04343b', accent: '#08b6c2',
    name: 'water', imageSrc: waterImage,
  },
  tree: {
    color: '#86911e', shade: '#3f3e0e', accent: '#b4c353',
    name: 'tree', imageSrc: treeImage,
  },
  mountain: {
    color: '#727272', shade: '#312f24', accent: '#a2a39e',
    name: 'mountain', imageSrc: mountainImage,
  },
  field: {
    color: '#e3b620', shade: '#bf6211', accent: '#e8d964', name: 'field',
    imageSrc: fieldImage,
  },
  wood: {
    color: '#8b5539', shade: '#411e01', accent: '', name: 'wood',
  },
  building: {
    color: '#ba3145', shade: '#570501', accent: '#f4625c',
    name: 'building', imageSrc: buildingImage,
  },
};

export default tiles;
