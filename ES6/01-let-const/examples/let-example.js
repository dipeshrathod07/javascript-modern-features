// Focused example: let
// Run with: node examples/let-example.js

console.log("=== let example ===");

let score = 10;
score = 20;

console.log(score);
// Expected output: 20
// let allows reassignment.

if (true) {
  let score = 30;
  console.log("Inside block:", score);
  // Expected output: Inside block: 30
}

console.log("Outside block:", score);
// Expected output: Outside block: 20
// The block has its own score variable.

try {
  console.log(total);
  let total = 100;
} catch (error) {
  console.log("TDZ error:", error.message);
}
// Accessing let before declaration causes a ReferenceError.
