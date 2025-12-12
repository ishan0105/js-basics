// Out of eight datatypes in JS, 7 are called primitive as they store only a single thing (be it a string or number or whatever)
// In contrast, objects are used to store keyed collections of various data and other entities.
// In an object, A property is a “key: value” pair, where key is a string (also called a “property name”), and value can be anything.

const person = new Object({
    firstName: "Ishan",
    lastName: "Bhatt",
    age: 23,
    eyeColor: "Brown"
});

const man = Object.create(person);
man.firstName = "Mark";
console.log("First name using Object.create(): ", man.firstName);

// Object Constructor
function Student(first, last, age, rollNo){
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.rollNo = rollNo;
}

const firstStudent = new Student('John', 'Cena', 21, 12);
console.log('First name using object constructor: ', firstStudent.firstName);

// Object Destructuring
const p = {
  firstName: "Sam",
  lastName: "Doe",
  age: 50
};

let {firstName, lastName} = p;
console.log('First name after destructuring: ', p.firstName);

// Object Prototypes
// To add a new property to existing object constructor, we cannot do something like:
// function Person(first, last, age, eye) {
//   this.firstName = first;
//   this.lastName = last;
//   this.age = age;
//   this.eyeColor = eye;
// }

// Person.nationality = "English";

// To add something, we need to add that property in constructor function itself like:
// this.natioanlity = 'English'
// This can also be done by using object's prototype

function Person(first, last, age, eyecolor) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.eyeColor = eyecolor;
}

Person.prototype.nationality = "English";
Person.prototype.name = function(){
    return this.firstName + " " + this.lastName;
}
const myFather = new Person("John", "Doe", 50, "blue");

console.log('Name after object prototype: ', myFather.name());
console.log('Nationality: ', myFather.nationality);

// Object.assign(target, source)
// Copies properties from a source object to a target object
const person1 = {
    firstName: 'Ishan',
    lastName: 'Bhatt',
    age: 25
};
const person2 = {firstName: 'John', lastName: 'Wick'};
Object.assign(person1, person2);
console.log('Name of first person: ', person1.firstName+' '+person1.lastName);

// Object.entries() reutrns an array of key/value pairs in an object
const person3 = {
  firstName : "John",
  lastName : "Doe",
  age : 50,
  eyeColor : "blue"
};

let text = Object.entries(person3);
console.log('Object in form of array: ', text);

// Object.fromEntries() creates an object from list of key value pairs
const fruits = [
  ["apples", 300],
  ["pears", 900],
  ["bananas", 500]
];

const myObj = Object.fromEntries(fruits);
console.log(myObj);