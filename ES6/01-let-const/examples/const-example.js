// Focused example: const
// Run with: node examples/const-example.js

console.log("=== const example ===");

const appName = "JavaScript Modern Features";
console.log(appName);
// Expected output: JavaScript Modern Features

try {
  appName = "React Learning";
} catch (error) {
  console.log("Reassignment error:", error.message);
}
// const variables cannot be reassigned.

const user = {
  name: "Dipesh",
  skill: "C#"
};

user.skill = "JavaScript";
user.nextGoal = "React";

console.log(user);
// Expected output: { name: 'Dipesh', skill: 'JavaScript', nextGoal: 'React' }
// const prevents reassignment, but object properties can still change.

const technologies = ["C#", ".NET"];
technologies.push("JavaScript");

console.log(technologies);
// Expected output: [ 'C#', '.NET', 'JavaScript' ]
