// Callbacks

function sayHi(name, cb)
{
    console.log(`Hello, ${name}`);
    cb(name);
}

function sayBye(name)
{
    console.log(`Bye ${name}!`);
}

sayHi('Ishan', sayBye);

// Promises 
let checkEven = new Promise((resolve, reject) => {
    let num = 4;
    if(num%2 == 0) resolve("Number is even");
    else reject("Number is odd");
});

checkEven
    .then((message) => console.log(message))
    .catch((error) => console.log(error));

// Promise.all
Promise.all([
    Promise.resolve("Task 1 completed"),
    Promise.resolve("Task 2 completed"),
    Promise.reject("Task 3 not completed"),
    Promise.resolve("Task 4 completed")
])
    .then((results) => console.log(results))
    .catch((error) => console.log(error));

