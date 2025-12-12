// asynchrnous tasks need proper management for its execution. 
// Hence, the code in its .then, .catch and .finally handlers are put into microtask queue
// Other low priority async tasks, such as setTimeout, events etc., are inserted into callback queue
// Priority: Call Stack > Microtask Queue > Callback Queue
// Event loop constantly whether microtask queue is empty or not. If not, its item is pushed into call stack (FIFO manner)
// Therefore, output of below code is: hii there, code finished, promise done!, Message of setTimeout

let promise = Promise.resolve();
setTimeout(() => {
    console.log('Message of setTimeout');
}, 1000);
promise.then(() => console.log("promise done!"));
console.log("hii there!");
console.log("code finished");

// What if order matters to us and we want to show the output in the sequence the code is written? We push other texts inisde the .then handler
// let p2 = Promise.resolve();
// p2.then(() => console.log("Message of setTimeout"))
//   .then(() => console.log("promise done"))
//   .then(() => console.log("hii there"))
//   .then(() => console.log("code finished"));