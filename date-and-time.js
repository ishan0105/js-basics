let now = new Date();
console.log(now);

// 0 means 01.01.1970 UTC+0
let Jan01_1970 = new Date(0);
console.log(Jan01_1970);

// now add 24 hours, get 02.01.1970 UTC+0
let Jan02_1970 = new Date(24 * 3600 * 1000);
console.log(Jan02_1970);

// Dates before 01.01.1970 have negative timestamps
// 31 Dec 1969
let Dec31_1969 = new Date(-24 * 3600 * 1000);
console.log( Dec31_1969 );

// time is not set so it is assumed to be midnight GMT
let date = new Date("2017-01-26");
console.log(date);

// Access date components: getFullYear(), getMonth(), getDate(), getHours(), getMinutes(), getSeconds(), getMilliseconds()
console.log(now.getDate());
console.log(now.getFullYear());
console.log(now.getMonth());
console.log(now.getUTCHours());
console.log(now.getHours());
console.log(now.getMinutes());
console.log(now.getSeconds());
console.log(now.getMilliseconds());
console.log(new Date().getTimezoneOffset()); // returns difference between UTC and local time zone in minutes

// auto correction
let newDate = new Date(2013,0,33); // 33 Jan 2013? No its 1st Feb 2013 after UTC to IST conversion
console.log(newDate);