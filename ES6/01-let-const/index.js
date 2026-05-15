// ES6: var, let, and const
// Run this file with: node index.js

console.log("=== var, let, and const demo ===\n");

// 1. var re-declaration
console.log("1. var re-declaration");

var course = "JavaScript";
var course = "Modern JavaScript";

console.log(course);
// Expected output: Modern JavaScript
// var allows re-declaration in the same scope.

console.log("");

// 2. let block scope
console.log("2. let block scope");

let developer = "C# developer";

if (true) {
  let developer = "JavaScript developer";
  console.log("Inside block:", developer);
  // Expected output: JavaScript developer
}

console.log("Outside block:", developer);
// Expected output: C# developer
// let is block-scoped, similar to variables declared inside a C# block.

console.log("");

// 3. const object mutation
console.log("3. const object mutation");

const profile = {
  name: "Dipesh",
  role: "Backend Developer"
};

profile.role = "Frontend Learner";
profile.language = "JavaScript";

console.log(profile);
// Expected output: { name: 'Dipesh', role: 'Frontend Learner', language: 'JavaScript' }
// const prevents reassignment of the variable, not mutation of object contents.

console.log("");

// 4. Hoisting examples
console.log("4. Hoisting examples");

console.log("var before declaration:", hoistedVar);
// Expected output: undefined

var hoistedVar = "I was declared with var";
console.log("var after assignment:", hoistedVar);

// let and const are hoisted too, but they cannot be accessed before declaration.
// They stay in the Temporal Dead Zone until the declaration line runs.

try {
  console.log(hoistedLet);
  let hoistedLet = "I was declared with let";
} catch (error) {
  console.log("let before declaration error:", error.message);
}

try {
  console.log(hoistedConst);
  const hoistedConst = "I was declared with const";
} catch (error) {
  console.log("const before declaration error:", error.message);
}

console.log("");

// 5. Temporal Dead Zone (TDZ)
console.log("5. Temporal Dead Zone (TDZ)");

let score = 90;

if (true) {
  // A new block-scoped score exists in this block because of the let below.
  // Accessing it before the declaration creates a TDZ error.
  try {
    console.log(score);
  } catch (error) {
    console.log("TDZ error:", error.message);
  }

  let score = 100;
  console.log("Block score after declaration:", score);
}

console.log("Outer score:", score);

console.log("");

// 6. Reassignment behavior
console.log("6. Reassignment behavior");

let framework = "Angular";
framework = "React";
console.log("let reassigned:", framework);
// Expected output: React

const database = "SQL Server";
console.log("const original value:", database);

try {
  database = "MongoDB";
} catch (error) {
  console.log("const reassignment error:", error.message);
}

console.log("");
console.log("Demo complete.");
