// || - OR operator
let hour = 12;

if (hour < 15 || hour > 10) {
  console.log("The office is closed.");
}

// && - AND operator
let minute = 30;

if (hour == 12 && minute == 30) {
  console.log("The time is 12:30");
}

// If first operand is truthy, AND returns the second operand
console.log(3 && 4);

// ! - NOT operator
console.log(!true);

// ?? - Nullish coalescing operator
// a ?? b means if a is defined, its a and if not, its b
let firstName = null;
let lastName = null;
let nickName = "Supercoder";
console.log(firstName ?? lastName ?? nickName ?? "Anonymous");

let height = null;
let width = 25;

// important: use parentheses
let area = (height ?? 100) * (width ?? 50);
console.log(area);
let x = (1 && 2) ?? 3;
console.log(x);