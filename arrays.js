let arr = new Array();
arr.push(2, 3, 4);
console.log(arr); // [2,3,4]

let fruits = ["Apple", "Banana", "Orange"];
console.log(fruits[1]); // Banana
fruits[1] = "Pear";
console.log(fruits[1]); // Pear
console.log(fruits.at(-1)); // Orange
console.log(fruits.at(1)); // Pear

// Methods: pop, push, shift, unshift
// push and pop are faster than shift and unshift
fruits.pop();
console.log(fruits); // [ 'Apple', 'Pear' ]
fruits.push("Lichi");
console.log(fruits); // [ 'Apple', 'Pear', 'Lichi' ]
// shift: removes the first element and returns it. if array is empty, undefined is returned
console.log(fruits.shift()); // Apple
console.log(fruits); // [ 'Pear', 'Lichi' ]
// unshift: Add the element to the beginning of the array
fruits.unshift("Orange");
console.log(fruits); // [ 'Orange', 'Pear', 'Lichi' ]
// push and unshift can add multiple elements at once
let brands = ["BMW"];
brands.push("Toyota", "Audi");
brands.unshift("Porsche", "Ford");
console.log(brands); // [ 'Porsche', 'Ford', 'BMW', 'Toyota', 'Audi' ]

// length
let x = [];
x[102] = 3;
console.log(x.length); // 103

// loops
let v = ["Apple", "Orange", "Pear"];

for (let i = 0; i < v.length; i++) {
  console.log(v[i]);
}
for (let value of v) {
  console.log(value);
}

// Multi dimensional array
let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
console.log(matrix[0][1]);

function sayHi(){
  console.log('Hi from array.js');
}