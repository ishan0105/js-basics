async function loadScript(src) {
  await import(src);
  console.log("Script loaded:", src);
}

loadScript("./hello.js");

// Flow: Script starts loading now, but runs later i.e. when the function has already finished
// If there is any code below loadScript(), it doesn't wait until the script loading finishes.
// If we want to use the new script as soon as it loads. It declares new functions and we want to run them.
// But if we do it immediately after loadScript(), it won't work.

// loadScript() function doesn't provide a way to track the load completion. Script loads and eventually runs, that's all.
// add callback function as second argument to loadScript() that should execute when the script loads.
// loadScriptCb() has callback function as second argument

function loadScriptCb(src, callback){
    import(src)
    .then((module) => {
        console.log('Loaded: ',src);
        callback(module);
    })
    .catch((err) => {
        console.error(err);
    });
}
loadScriptCb("./hello.js", (module) => {
    console.log('Callback executed!');
    console.log("Module imported: ", module);
});

// Other than these examples of importing a script, here are basic normal callback examples
// Simple callback
function greet(name, callback) {
  console.log("Hello " + name);
  callback(name);
}

function sayBye(name) {
  console.log("Goodbye " + name + "!");
}

greet("Ishan", sayBye);

// Callback inside callback
function step1(callback){
    setTimeout(() => {
        console.log('Step 1 completed!');
        callback();
    }, 1000);
}

function step2(callback){
    setTimeout(() => {
        console.log('Step 2 completed!');
        callback();
    }, 1000);
}

function step3(callback){
    setTimeout(() => {
        console.log('Step 3 completed!');
    }, 1000);
}

step1(step2(step3()));