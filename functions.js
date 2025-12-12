const readline = require("readline");

// Named Function
function namedFun() {
  return "Named function called!!";
}
console.log(namedFun());

// Anonymous Function
const anonymousFun = function () {
  return "Anonymous function called!!";
};
console.log(anonymousFun());

// Function Expression
const add = function (a, b) {
  console.log("Function expression called!!");
  return a + b;
};
console.log(add(2, 3));

// Arrow Function
const arrowFun = (name) => {
  let message = `Hello ${name}!!`;
  console.log(message);
};
arrowFun("Ishan");

// IIFE: Immediately Invoked Function Expression
(function () {
  console.log("IIFE called!!");
})();

// Callback Function
function num(n, callback) {
  return callback(n);
}

const double = (n) => {
  return n * n;
};
console.log(num(5, double));

function printUser(name) {
  return name;
}

function printHello(name, callback) {
  return callback(`Hello ${name}`);
}

console.log(printHello("Ishan", printUser));

// Async Function
async function fetchData() {
  try {
    return "Data fetched!!";
  } catch {
    return "Error!!";
  }
}

fetchData()
  .then((x) => {
    console.log(x);
  })
  .catch((err) => {
    console.error(err);
  }); // can also be written as: fetchData().then(console.log).catch(console.error);

// Function expression
let sayHi = function () {
  console.log("sayHi called");
  return "Hii";
}; // semicolon at the end tells that we are giving a value to 'let' and that value can be function itself.
let sayHello = function () {
  console.log("Hello");
};
console.log(sayHi());
console.log(sayHello);
againSayHi = sayHi;
againSayHi();

// callback function: showOk and showCancel passed in the arguments are called callback functions or just callbacks
function ask(question, yes, no) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question(question + " (yes/no): ", (answer) => {
    if (answer.toLowerCase() === "yes") yes();
    else no();
    rl.close();
  });
}

function showOk() {
  console.log("You agreed.");
}

function showCancel() {
  console.log("You canceled the execution.");
}

ask("Do you agree?", showOk, showCancel);

// Function Expression vs Function Declaration
// 1. Difference of syntax
// 2. A Function Expression is created when the execution reaches it and is usable only from that moment.
//    A Function Declaration can be called earlier even before it is defined.
// 3. In strict mode, when a Function Declaration is within a code block, it’s visible everywhere inside that block. But not outside of it.
//    Whereas, if we had used Function Expression instead of Function Declaration, it can be used outside the block.
// For code snippet, see: https://javascript.info/function-expressions (point before summary)