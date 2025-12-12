// A simple predicate checking if a number is even
const isEven = (num) => {
  return num % 2 === 0;
};

// A predicate checking if a string is empty
const isEmpty = (str) => {
  return str.length === 0;
};

// A predicate checking if an object has a specific property
const hasNameProperty = (obj) => {
  return obj.hasOwnProperty("name");
};

// Using a predicate with array.filter()
const numbers = [1, 2, 3, 4, 5, 6];
const evenNumbers = numbers.filter(isEven); // [2, 4, 6]
console.log(evenNumbers);

// Using a predicate with array.find()
const users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];
const findBob = (user) => user.name === "Bob";
const bob = users.find(findBob); // { id: 2, name: 'Bob' }
console.log(bob);

// Both the above predicates with array.filter() and array.find() can be written as:
console.log(numbers.filter((n) => n%2 === 0));
console.log(users.find((u) => u.name === 'Bob'));