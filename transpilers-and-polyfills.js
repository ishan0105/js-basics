// Transpilers
// Translates source code to another source code.
// It can parse modern code and rewrite it using older syntax constructs, so that it’ll also work in outdated engines.
// Example: ?? operator was not available in JS before 2020. So, transpiler automatically changes it like:

// before running transpiler
let height;
height = height ?? 100;
console.log("Newer way: ", height);

// after running transpiler
height = (height !== undefined && height !== null) ? height : 100;
console.log('Older way: ', height);

// Babel is one of the most prominent transpilers out there.

// Polyfills
// New language features not only include syntax and operators changes, but also built-in functions.
// Example: Math.trunc(n) removes decimal part from 'n'
// In some very outdated JS engines, there is no Math.trunc function
// Therefore, we just need to declare the missing functions
// A script that updates/adds new functions is called 'polyfill'. It fills in the gap and adds missing implementations

if(!Math.trunc){
    Math.trunc = function(number){
        return number < 0 ? Math.ceil(number) : Math.floor(number);
    };
}
console.log(Math.trunc(4.7));

