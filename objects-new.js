// Out of eight datatypes in JS, 7 are called primitive as they store only a single thing (be it a string or number or whatever)
// In contrast, objects are used to store keyed collections of various data and other entities.
// In an object, A property is a “key: value” pair, where key is a string (also called a “property name”), and value can be anything.

// Syntax to create empty objects
let a = new Object();
let b = {};

// Literals and properties
let user = {
    name: "Ishan",
    age: 22
};
user.isAdmin = true;
console.log(user.name);
console.log(user.isAdmin);
delete user.isAdmin;
console.log(user.isAdmin); // prints 'undefined' if we access value of key which is not present in object

// Multiword key name
let user1 = {
  name: "John",
  age: 30,
  "likes birds": true, // multiword property name must be quoted
};
console.log(user1["likes birds"]);

// Complex expression to assign name to a key of an object
let fruit = "apple";
let bag = {
  [fruit + "Computers"]: 5, // bag.appleComputers = 5
};
console.log(bag.appleComputers);

// For-in loop
for(key in user){
    console.log(key, 'is:', user[key]);
}


// ------------------ Object referencing and copying ------------------
// Diff b/w objects and other primitive types: Objects are stored and copied by reference, whereas primitive values are always copied as a whole value.
// When we do this:
let u = {name: 'Ishan'};
// Object is stored somewhere in the memory while the 'u' variable has a 'reference' to it.
let c = u;  // copy the reference
c.name = 'John';
console.log(u.name);

// Comparsion by reference
let o1 = {};
let o2 = o1;
console.log(o1==o2);
console.log(o1 === o2);
let o3 = {};
console.log(o1 == o3);

// Cloning and merging: New object can be created and replicate the structure of existing one by iterating over its properties
let clone = {};
for (let key in user) {
  clone[key] = user[key];
}
clone.name = 'James';
console.log(user.name);
console.log(clone.name);

// Object.assign
let permission1 = {canView: true};
let permission2 = {canEdit: true};
Object.assign(user, permission1, permission2);
console.log(user.canView);
// Object.assign to perform object cloning
let c1 = Object.assign({}, user);
console.log(c1);


// ------------------ Object methods and 'this' ------------------
user.sayHi = function(){
    console.log('Hii');
}
user.sayHi();
// Same thing can also be done as:
function sayHello(){
    console.log('Hello');
}
user.sayHello = sayHello;
user.sayHello();
user = {
    name: 'Ishan',
    sayName: function(){
        console.log(this.name);
    }
};
user.sayName();

function sayHey(){
    console.log(this.name);     // the value of 'this' is evaluated during runtime, depending upon the context
}
user.f = sayHey;
user.f();

// Optional chaining '?'
let details = {};
console.log(details.address); // 'details' is null so 'address' won't be present in the object and hence returns error or 'undefined'
console.log(details.address ? details.address.street ? details.address.street.name : null : null); // better way of handling
// Optional chaining - '?' stops the evaluation if the value before '?' is undefined or null and returns undefined
// Example: values?.prop returns values.prop if 'values' exists, otherwise undefined
console.log(details?.address?.street);