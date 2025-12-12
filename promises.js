// A promise is a special JavaScript object that links the “producing code” (code which provides something) and the “consuming code” (code which consumes the data given by producing code) together.
// In terms of our analogy: this is the “subscription list”.
// The “producing code” takes whatever time it needs to produce the PROMISED (in a way it tells that I'll surely give something) result, and the “promise” makes that result available to all of the subscribed code when it’s ready.

let promise = new Promise(function (resolve, reject) {
  // function passed to the Promise is the executor code or 'producing code'
  // when new Promise is created, the executor runs automatically
  // arguments of Promise: resolve and reject, are the callbacks provided by JS itself
  // When executor obtains the result, be it sooner or later, doesn't matter, it should call one of these callbacks
  // 1. resolve(value): if the job is finished successfully, the result of executor code is passed to resolve() callback
  // 2. reject(error): if an error is occurred, it is passed to the reject() callback.
  // initial state of 'promise' object: {status: pending, result: undefined}
  // possible states: 1. resolve(value): {state: fulfilled, result: value} OR 2. reject(error): {state: rejected, result: error}

  // after 1 second signal that the job is done with the result "done"
  // i.e. After one second of “processing”, the executor calls resolve("done") to produce the result.
  // This changes the state of the promise object: {status: pending, result: undefined} to {status: fulfilled, result: value}
  setTimeout(() => resolve("done"), 1000);
  // if we write: setTimeout(() => reject(new Error("Whoops!")), 1000);
  // This changes the state of the promise object: {status: pending, result: undefined} to {status: rejected, result: error}
});

// The executor should call only one resolve or one reject. Any state change is final. All further calls of resolve and reject are ignored

// Consumers: 'then' and 'catch'
// Promise object serves as link between executor code and consuming code, which will receive result or error.
// Consuming functions can be registered (subscribed) using the methods .then and .catch.

let promise1 = new Promise(function (resolve, reject) {
  setTimeout(() => {
    resolve("done!");
  }, 1000);
});

promise1.then((res) => console.log(res)).catch((err) => console.error(err));

let promise2 = new Promise(function (resolve, reject) {
  setTimeout(() => {
    reject("error!");
  }, 1000);
});

promise2.then((res) => console.log(res)).catch((err) => console.error(err));

// If we are interested to know only about errors, then we can skip .then and simply write: promise2.catch((err) => conosle.error(err));

// Cleanup: finally
// The idea of finally is to set up a handler for performing cleanup/finalizing after the previous operations are complete.

// Promise chaining
// result is passed through the chain of .then handlers
let promise3 = new Promise(function (resolve, reject) {
  setTimeout(() => resolve(1), 1000);
}).then(function (result) {
    console.log(result); // 1
    return result * 2;
  })
  .then(function (result) {
    console.log(result); // 2
    return result * 2;
  })
  .then(function (result) {
    console.log(result); // 4
    return result * 2;
  });
// Every call to .then returns a new promise so that we can call the next .then using the returned response of current .then
// When a handler returns a value, it becomes the result of that promise, so the next .then is called with it.

// Classic error: if we write promise.then() multiple times separately, then it won't give us the expected result and returns 1 each time.
// In that case, we are adding several handlers to one promise. 
// They don’t pass the result to each other; instead they process it independently.

new Promise(function (resolve, reject) {
  setTimeout(() => resolve(1), 1000);
})
  .then(function (result) {
    console.log(result); // 1

    return new Promise((resolve, reject) => {
      // (*)
      setTimeout(() => resolve(result * 2), result*1000);
    });
  })
  .then(function (result) {
    // (**)

    console.log(result); // 2

    return new Promise((resolve, reject) => {
      setTimeout(() => resolve(result * 2), result*1000);
    });
  })
  .then(function (result) {
    console.log(result); // 4
  });