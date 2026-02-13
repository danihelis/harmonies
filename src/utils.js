export function shuffle(array) {
  for (let i = 1; i < array.length; i++) {
    const index = Math.floor(Math.random() * (i + 1));
    if (i !== index) {
      const swap = array[i];
      array[i] = array[index];
      array[index] = swap;
    }
  }
  return array;
}


export function choice(array) {
  const index = Math.floor(Math.random() * array.length);
  return array[index];
}


export function sample(array, size, repeated = false) {
  if (repeated) {
    const values = [];
    for (let i = 0; i < size; i++) {
      values.push(choice(array));
    }
    return values;
  }
  else {
    return shuffle(array).slice(0, size);
  }
}


export function draw(array, size) {
  return shuffle(array).splice(0, size);
}


export function pick(array) {
  const drawn = draw(array, 1);
  return drawn[0];
}
