// Focused example: var
// Run with: node examples/var-example.js

console.log("=== var example ===");

var language = "JavaScript";
var language = "Modern JavaScript";

console.log(language);
// Expected output: Modern JavaScript
// var allows re-declaration in the same scope.

function showVarScope() {
  if (true) {
    var message = "var is function-scoped";
  }

  console.log(message);
  // Expected output: var is function-scoped
  // message is available here because var is scoped to the function.
}

showVarScope();

console.log(beforeDeclaration);
// Expected output: undefined
// var is hoisted and initialized with undefined.

var beforeDeclaration = "Declared later";
console.log(beforeDeclaration);
// Expected output: Declared later
