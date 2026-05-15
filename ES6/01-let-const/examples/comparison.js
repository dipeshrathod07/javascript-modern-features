// Side-by-side comparison: var vs let vs const
// Run with: node examples/comparison.js

console.log("=== var vs let vs const comparison ===\n");

console.log("1. Scope");

if (true) {
  var functionScoped = "I came from var";
  let blockScoped = "I came from let";
  const alsoBlockScoped = "I came from const";

  console.log(blockScoped);
  console.log(alsoBlockScoped);
}

console.log(functionScoped);
// Expected output: I came from var

try {
  console.log(blockScoped);
} catch (error) {
  console.log("let outside block:", error.message);
}

try {
  console.log(alsoBlockScoped);
} catch (error) {
  console.log("const outside block:", error.message);
}

console.log("");
console.log("2. Re-declaration and reassignment");

var oldVariable = "first";
var oldVariable = "second";
console.log("var re-declared:", oldVariable);

let changingVariable = "first";
changingVariable = "second";
console.log("let reassigned:", changingVariable);

const fixedVariable = "first";
console.log("const value:", fixedVariable);

try {
  fixedVariable = "second";
} catch (error) {
  console.log("const reassignment:", error.message);
}

console.log("");
console.log("3. Recommended modern usage");

const defaultChoice = "Use const by default";
let onlyWhenNeeded = "Use let";
onlyWhenNeeded = "Use let when reassignment is needed";

console.log(defaultChoice);
console.log(onlyWhenNeeded);
console.log("Avoid var in new JavaScript code.");
