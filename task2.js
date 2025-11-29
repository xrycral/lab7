"use strict";

const removeElements = (array, ...items) => {
  for (const item of items) {
    const i = array.indexOf(item);
    if (i !== -1) array.splice(i, 1);
  }
};

const array = [1, 2, 3, 4, 5, 6, 7];
removeElements(array, 5, 1, 6);
console.log(array);

const array1 = ["Kiev", "Beijing", "Lima", "Saratov"];
removeElements(array1, "Lima", "Berlin", "Kiev");
console.log(array1);
