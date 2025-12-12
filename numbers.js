let num1 = 1000000000;  // can also be written as 1_000_000_000, 1e9
let num2 = 16;
console.log(num2.toString());

let x = 1.23456;
console.log(Math.round(x*100)/100);     // 1.23456 * 100 -> 123.456 -> 1.23
console.log(x.toFixed(1));  // rounds up or down to the nearest value and sets only 1 decimal digit after decimal
let y = 12.34;
console.log(y.toFixed(5));  // if original number has less digits thant what is mentioned in toFixed(), then 0s are added at the end

// isNaN(value) converts its argument to a number and then tests it for being NaN
// isFinite(value) converts its argument to a number and returns true if it’s a regular number, not NaN/Infinity/-Infinity
console.log(isNaN(NaN));
console.log(isNaN("str"));
console.log(isFinite("15"));
console.log(isFinite("str"));
console.log(isFinite(Infinity));

// parseInt and parseFloat
console.log(parseInt("100px")); // 100
console.log(parseFloat("12.5em")); // 12.5

console.log(parseInt("12.3")); // 12, only the integer part is returned
console.log(parseFloat("12.3.4"));

// other Math functions: randome(), min(a,b,c,...), max(a,b,c,...), pow(x,y)