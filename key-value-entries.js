// ---------------------------------------------
// Object.keys, values, entries examples
// ---------------------------------------------

let user = {
  name: "John",
  age: 30,
};

// Object.keys
console.log("Object.keys:");
console.log(Object.keys(user)); // ["name", "age"]

// Object.values
console.log("\nObject.values:");
console.log(Object.values(user)); // ["John", 30]

// Object.entries
console.log("\nObject.entries:");
console.log(Object.entries(user)); // [ ["name", "John"], ["age", 30] ]

// ---------------------------------------------
// Looping with Object.entries
// ---------------------------------------------

console.log("\nLooping with Object.entries:");

for (let [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}

// ---------------------------------------------
// Using entries with array methods (map)
// ---------------------------------------------

let prices = {
  banana: 1,
  orange: 2,
  meat: 4,
};

console.log("\nOriginal prices:");
console.log(prices);

let doubled = Object.fromEntries(
  Object.entries(prices).map(([key, value]) => [key, value * 2])
);

console.log("\nDoubled prices:");
console.log(doubled); // { banana: 2, orange: 4, meat: 8 }

// ---------------------------------------------
// Converting Map to Object using fromEntries
// ---------------------------------------------

let map = new Map([
  ["banana", 1],
  ["orange", 2],
  ["meat", 4],
]);

console.log("\nMap:");
console.log(map);

let objFromMap = Object.fromEntries(map);

console.log("\nObject from Map:");
console.log(objFromMap); // { banana: 1, orange: 2, meat: 4 }
