// for loop
let text='';
for(let i=0;i<3;i++){
    text+='For loop execution count: ' + (i + 1) + '\n';
}
console.log(text);

// while loop
let j=0;
while(j<3){
    console.log('While loop execution count: ', j+1);
    j++;
}
j=0;

// do-while loop
do {
    console.log('Do while loop execution count: ', (j+1));
    j++;
}
while (j<3);

// for-in loop
const person = {fname:"John", lname:"Doe", age:25};

let msg = "";
for (let x in person) {
  msg += person[x] + ' ';
}
console.log('for-in loop output: ', msg);