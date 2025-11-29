'use strict';

const unique = (array) => {
  const result = []

  for (const item of array) {
    if (result.includes(item)) continue 

    result.push(item)
  }

  return result
};

const result = unique([2, 1, 1, 3, 2]);
console.log(result);
const result1 = unique(['top', 'bottom', 'top', 'left']);
console.log(result1);
