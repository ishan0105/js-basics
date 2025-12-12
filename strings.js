// can be declared with single quotes, double quotes and backticks
// advantage of backticks: allow a string to span multiple lines
let guestList = `Guests:
 * John
 * Pete
 * Mary`;
console.log(guestList);

// Length and index
let str = 'Hello';
console.log(str[0]);
console.log(str.at(0));
console.log(str[str.length - 1]);
console.log(str.at(-1));
console.log(str[-2]);
console.log(str.at(-2));

// Strings are immutable
let str1 = 'Hi';
str1 = 'A' + str1[1];
console.log(str1);

// Change the case
console.log('Interface'.toUpperCase());
console.log('Interface'.toLowerCase());
console.log("Interface"[0].toLowerCase());

// Searching the substring
let str2 = "Widget with id";

console.log(str2.indexOf("Widget"));
console.log(str2.indexOf("widget"));
console.log(str2.indexOf("id"));

// includes, startsWith, endsWith
// str.includes(substr, pos) returns true/false if substr is present in str, and pos is optional argument defining the position to start searching from.
console.log('Widget with id'.includes('Widget'));
console.log('Widget with id'.includes('WidgeT'));
console.log("Widget".includes("id"));
console.log("Widget".includes("id", 3));

// slice(start, end) gets substring from 'start' to 'end'
let s1 = 'stringify';
console.log(s1.slice(0,5)); // strin
console.log(s1.slice(0,1)); // s
console.log(s1.slice(2)); // ringify
console.log(s1.slice(-4, -1)); // gif
console.log(s1.substring(2, 6)); // "ring"
console.log(s1.substring(6, 2)); // "ring"
console.log(s1.slice(2, 6)); // "ring" (the same)
console.log(s1.slice(6, 2)); // "" (an empty string)
console.log(s1.substring(-4, 2)); // "gi"

// Comparing strings
// Lowercase letters are always greater than uppercase letters
// Letters with diacritical marks are out of order
console.log('a' > 'Z'); // true
console.log("Österreich" > "Zealand"); // true

// codePointAt returns corresponding ASCII value from its character
console.log( "Z".codePointAt(0) ); // 90
console.log( "z".codePointAt(0) ); // 122
console.log( "z".codePointAt(0).toString(16) ); // 7a

// codeFromAt returns character from its ASCII value
console.log( String.fromCodePoint(90) ); // Z
console.log( String.fromCodePoint(0x5a) ); // Z 