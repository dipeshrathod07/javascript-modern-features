// ES6 Spread and Rest - Runnable Interview Examples

console.log("--- Spread with arrays ---");
const frontend = ["HTML", "CSS"];
const backend = ["Node", "Express"];
const fullStack = [...frontend, "JavaScript", ...backend];
console.log(fullStack);

console.log("\n--- Spread with objects ---");
const user = { name: "Amit", role: "User" };
const adminUser = { ...user, role: "Admin", active: true };
console.log(adminUser);

console.log("\n--- Shallow copy warning ---");
const original = { name: "Laptop", specs: { ram: "16GB" } };
const copy = { ...original };
copy.specs.ram = "32GB";
console.log(original.specs.ram); // 32GB because nested object is shared

console.log("\n--- Rest parameters ---");
function calculateTotal(...amounts) {
  return amounts.reduce((sum, amount) => sum + amount, 0);
}
console.log(calculateTotal(100, 200, 300)); // 600

console.log("\n--- Rest with named parameter ---");
function createTeam(lead, ...members) {
  console.log(`Lead: ${lead}`);
  console.log(`Members: ${members.join(", ")}`);
}
createTeam("Priya", "Ravi", "Neha", "Aman");
