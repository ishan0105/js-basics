// Global Execution Context (GEC) is created
// Memory Creation Phase (Hoisting):
//   num: undefined
//   square: reference to function (whole function stored)
//   square2: undefined
//   square4: undefined

var num = 2;  
// Code Execution Phase: num is assigned value 2 in GEC

function square(num){  
    // Function is stored in memory during GEC creation
    // New Function Execution Context (FEC) will be created when this is invoked
    var ans = num*num;  
    // In each FEC:
    // Memory Creation Phase: ans: undefined, parameter num: argument value
    // Code Execution Phase: ans is assigned product of num*num
    return ans;  
    // Returned value is passed back to caller EC
}

var square2 = square(num);  
// Function call → New FEC created for square()
// In this FEC: parameter num = 2
// Execution: ans = 2*2 = 4, return 4
// After execution, FEC is destroyed and 4 is assigned to square2 in GEC

var square4 = square(4);  
// Function call → New FEC created for square()
// In this FEC: parameter num = 4
// Execution: ans = 4*4 = 16, return 16
// After execution, FEC is destroyed and 16 is assigned to square4 in GEC

console.log('Square of 2:', square2);
// Logs "Square of 2: 4"

console.log('Square of 4:', square4);
// Logs "Square of 4: 16"
