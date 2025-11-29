"use strict";

const removeElement = (array, item) => {
  const i = array.indexOf(item);
  if (i !== -1) array.splice(i, 1);
};

const array = [1, 2, 3, 4, 5, 6, 7];
removeElement(array, 5);
console.log(array);

const array1 = ["Kiev", "Beijing", "Lima", "Saratov"];
removeElement(array1, "Lima"); 
removeElement(array1, "Berlin"); 
console.log(array1);
