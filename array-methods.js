let arr = [1, 2, 3];

// splice → Insert/Remove at specific index
let arrSplice = ["I", "study", "JavaScript"];
arrSplice.splice(1, 1); // removes 1 element from index 1
console.log("arrSplice:", arrSplice);

let arrSplice2 = ["I", "study", "JavaScript", "right", "now"];
arrSplice2.splice(0, 3, "Let's", "dance"); // removes first 3 elements and replaces them with another
console.log("arrSplice2:", arrSplice2);

let arrSplice3 = [1, 2, 5];
arrSplice3.splice(-1, 0, 3, 4); // from index -1 (one step from the end), remove 0 elements and then insert 3 and 4
console.log("arrSplice3: ", arrSplice3);

// arr.slice([start], [end]) returns a new array copying all the items from index 'start' to 'end' (start inclusive, end exclusive)
console.log('slice');
let letters = ["t", "e", "s", "t"];
console.log(letters.slice(1,3)); // e,s
console.log(letters.slice(-2)); // ["s","t"]

// concat → Combine arrays
console.log('concat');
let a = [1, 2];
let b = a.concat([3, 4], 5);
console.log(b);

// searching and checking: arr.indexOf(ind), arr.includes(x)

let searchArr = [1, 0, false, NaN];

searchArr.indexOf(0); // 1
searchArr.indexOf(false); // 2
searchArr.indexOf(null); // -1

searchArr.includes(1); // true
[NaN].includes(NaN); // true

// find → returns element
let users = [
  { id: 1, name: "John" },
  { id: 2, name: "Pete" },
  { id: 3, name: "Mary" },
];

users.find((u) => u.id === 2); // {id:2,name:"Pete"}

// findIndex → returns index
users.findIndex((u) => u.name === "Mary"); // 2

// filter → returns all matched
let nums = [1, 2, 3, 4, 5];
nums.filter((n) => n % 2 === 0); // [2,4]

// map: calls a function on each element of array and returns its result
// Syntax: let result = arr.map(function(item, index, array) {}

let lengths = ["Ishan", "Country", "Name"].map(item => item.length);
console.log('Lengths:', lengths);
let lengths2 = lengths.map(myFun);
console.log("Lengths 2:", lengths2);

// function inside the map() or callback function takes 3 parameters: value, index and array
// when callback function uses only 'value', the 'index' and 'array' parameter can be ommitted
function myFun(value, index, array){ 
  return value*2;
}

// sort(): sorts the array in-place
lengths.sort();
console.log('Sorted lengths: ',lengths);

// reverse(): reverses the order of elements
lengths.reverse();
console.log('Reversed lengths: ', lengths);

// split and join
// if a person writes multiple names in the form of comma-delimited list of names like 'John, Gary, David' etc., but for us an array of names would be much more comfortable to use. then we can do something like:
let names = 'John,Gary,David';
let nameArr = names.split(',');
for(let x of nameArr){
  console.log(x);
}

// reduce(): takes a callback function and iterates over the array, passing values into the callback each time
// syntax: arr.reduce(callback(accumulator, currentValue, index, array), initialValue);
// reduce() internally working:
// if initialValue is undefined, accumulator becomes arr[0] and startIndex becomes 1, otherwise it becomes initialValue and startindex=0
// logic related to startIndex:
// for (let i = startIndex; i < arr.length; i++) { accumulator = callback(accumulator, arr[i], i, arr); }
let vec = [1, 2, 3, 4];
let sum = vec.reduce((acc, curr) => acc + curr, 0);
console.log('sum:', sum);