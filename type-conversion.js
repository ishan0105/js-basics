// String to Number
console.log(Number("3.14"));
console.log(Number(Math.PI));
console.log(Number("    "));
console.log(Number(""));
console.log(Number("99 88"));
console.log(Number("John"));
let y = "5";
let x = +y; // Unary + operator converts string to number
console.log(x);
y = "John";
x = +y;
console.log(x);
console.log(parseInt("-10"));
console.log(parseInt("10.33"));
console.log(parseFloat("10"));
console.log(parseFloat("10.33"));
console.log(parseFloat('10 20 30'));
console.log(parseFloat("100 years"));

// Number to string
let a = 5;
console.log(String(a)); // same as a.toString()
console.log(String(10)); // same as (10).toString()
console.log(String(10+11)); // same as (10+11).toString()

// Date to Number
const d = new Date();
console.log(d);
console.log(Number(d));

// Date to String
console.log(String(Date()));

// Boolean to Number
console.log(Number(false));
console.log(Number(true));

// Boolean to String
console.log(String(false)); // same as false.toString()
console.log(String(true)); // same as true.toString()