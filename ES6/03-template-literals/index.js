// ES6 Template Literals - Runnable Interview Examples

console.log("--- Basic interpolation ---");
const firstName = "John";
const lastName = "Doe";
const fullName = `${firstName} ${lastName}`;
console.log(`Full Name: ${fullName}`); // Full Name: John Doe

console.log("\n--- Embedded expressions ---");
const price = 250;
const quantity = 4;
console.log(`Total Amount: ${price * quantity}`); // Total Amount: 1000

console.log("\n--- Multi-line strings ---");
const product = "Laptop";
const stock = 12;
console.log(`Product: ${product}
Available Stock: ${stock}
Status: ${stock > 0 ? "In Stock" : "Out of Stock"}`);

console.log("\n--- Real-world message ---");
function welcomeUser(name, role) {
  return `Welcome ${name}, you are logged in as ${role}.`;
}
console.log(welcomeUser("Admin", "Manager"));

console.log("\n--- Tagged template overview ---");
function highlight(strings, value) {
  return `${strings[0]}**${value}**${strings[1]}`;
}
console.log(highlight`Current status is ${"Active"}.`);
