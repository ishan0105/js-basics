// single line arrow function
let sum = (a,b) => a+b;

console.log('Single line arrow function output: ', sum(2,3));

// multiline arrow function
let multiSum = (a,b) => {
    let res = a+b;
    return res;
}
console.log('Multi line arrow function output: ', multiSum(3,4));

// same function in other ways - for comparison
function sumDeclaration(a, b) {
  return a + b;
}
console.log('Function declaration output: ', sumDeclaration(4,5));

let sumExpression = function (a, b) {
  return a + b;
};
console.log('Function expression output', sumExpression(5,6));