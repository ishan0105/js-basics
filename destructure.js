let arr = ["Ishan", "Bhatt"];
let [firstName, lastName] = arr;
console.log(`Full name is: ${firstName} ${lastName}`);
// can also be done as
let fname = arr[0];
let lname = arr[1];
let [f, l] = "Ishan Bhatt".split(' ');
console.log('First name:', fname);
console.log("First name:", f);

// swap the values
let guest = "Jane";
let admin = "Pete";
[guest, admin] = [admin, guest];
console.log('Guest:', guest);
console.log("Admin:", admin);

// spread operator
// example without spread operator
let [name1, name2] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log(name1);
console.log(name2);
// example with spread operator
console.log('---- spread operator ----')
let [n1, n2, ...rest] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log(n1);
console.log(rest[0]);
console.log(rest[1]);
console.log(rest.length);

// default values
let [myName = "Guest", surname = "Anonymous"] = ["Julius"];
console.log("My Name:", myName);
console.log("Surname:", surname);

// object destructuring
let options = {
  title: "Menu",
  width: 100,
  height: 200,
};

let { title, width, height } = options;
console.log("Title:", title);
console.log("Width:", width);
console.log("Height:", height);
// changed the order in let {...} and still values are allocated
let { h, w, t } = { t: "Menu", h: 200, w: 100 };

let opt = {
  t1: "Menu",
};

let { w1 = 100, h1 = 200, t1 } = opt;
console.log('t1:',t1);
console.log("w1:", w1);
// rest pattern
let opt1 = {
    t2: "Menu",
    h2: 200,
    w2: 100
};
let {t2, ...rest1} = opt1;
console.log('t2:',t2);
console.log("rest1.h2:", rest1.h2);