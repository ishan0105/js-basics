// 🔹 Variable Hoisting

console.log("var before declaration:", x);
var x = 10;
console.log("var after assignment:", x); 

try {
  console.log("let before declaration:", y);
} catch (e) {
  console.log("let before declaration error:", e.message);
}
let y = 20;
console.log("let after assignment:", y);

try {
  console.log("const before declaration:", z); 
} catch (e) {
  console.log("const before declaration error:", e.message);
}
const z = 30;
console.log("const after assignment:", z); 


// 🔹 Function Hoisting
console.log("Function Hoisting!!!!");
sayHi(); 
function sayHi() {
  console.log("Hi from function declaration");
}

try {
  sayHello();
} catch (e) {
  console.log("var function expression error:", e.message);
}
var sayHello = function () {
  console.log("Hello from var function expression");
};
sayHello();

try {
  sayBye(); 
} catch (e) {
  console.log("let function expression error:", e.message);
}
let sayBye = () => {
  console.log("Bye from let function expression");
};
sayBye();
