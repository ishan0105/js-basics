// 1. Global Scope
let globalVar = "I am Global";

function globalScopeDemo() {
  console.log("Global Scope Demo::");
  console.log(globalVar); // ✅ Accessible everywhere
}

// 2. Function Scope
function functionScopeDemo() {
  console.log("Function Scope Demo::");
  let functionVar = "I am inside function scope";
  console.log(functionVar); // ✅ Accessible here
}
// console.log(functionVar); // ❌ Error: Not accessible outside

// 3. Block Scope
function blockScopeDemo() {
  console.log("Block Scope Demo::");
  if (true) {
    let blockVar = "I am Block Scoped (let)";
    const constBlock = "I am Block Scoped (const)";
    var notBlockScoped = "I am var (leaks out)";
    console.log(blockVar); // ✅ Works
    console.log(constBlock); // ✅ Works
  }

  // console.log(blockVar);   // ❌ Error
  // console.log(constBlock); // ❌ Error
  console.log(notBlockScoped); // ✅ Still accessible (because var ignores block scope)
}

// 4. Lexical Scope
function lexicalScopeDemo() {
  console.log("Lexical Scope Demo::");
  let outerVar = "I am from outer function";

  function inner() {
    console.log(outerVar); // ✅ Can access because of lexical scope
  }

  inner();
}

// 5. Scope Chain
function scopeChainDemo() {
  console.log("Scope Chain Demo::");
  let outerVar = "I am outer";

  function outer() {
    let innerVar = "I am inner";

    function deepest() {
      console.log(innerVar); // ✅ Found in outer()
      console.log(outerVar); // ✅ Found in scopeChainDemo()
      console.log(globalVar); // ✅ Found in global scope
    }

    deepest();
  }

  outer();
}
globalScopeDemo();
functionScopeDemo();
blockScopeDemo();
lexicalScopeDemo();
scopeChainDemo();
