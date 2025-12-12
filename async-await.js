// async/await: special syntax to work with promises
// async: the word 'async' before a function means the function always return a promise. Other values are wrapped in a resolve promise automatically
async function f(){
    return 1;
    // can also be written as: Promise.resovle(1);
}
// f().then(console.log);
// f().then((x) => console.log(x));

// await keyword: works only inside async function
async function f1(){
    console.log('f1 started');
    let promise = new Promise((resolve, reject) => {
        setTimeout(() => resolve('done!'), 1000);
    });
    console.log('before await');
    let result = await promise;
    console.log(result);
    console.log('f1 ended');
}
f1();