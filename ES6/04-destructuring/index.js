// ES6 Destructuring - Runnable Interview Examples

console.log("--- Object destructuring ---");
const user = { id: 1, name: "Asha", role: "Admin" };
const { name, role } = user;
console.log(name); // Asha
console.log(role); // Admin

console.log("\n--- Array destructuring ---");
const scores = [90, 85, 72];
const [firstScore, secondScore] = scores;
console.log(firstScore); // 90
console.log(secondScore); // 85

console.log("\n--- Default values and renaming ---");
const employee = { empName: "Ravi" };
const { empName: employeeName, department = "Engineering" } = employee;
console.log(employeeName); // Ravi
console.log(department); // Engineering

console.log("\n--- Nested destructuring ---");
const order = { id: 101, customer: { fullName: "Neha Shah", city: "Surat" } };
const { customer: { fullName, city } } = order;
console.log(`${fullName} lives in ${city}`);

console.log("\n--- Function parameter destructuring ---");
function printProduct({ name, price, stock = 0 }) {
  console.log(`${name} costs ${price} and has stock ${stock}`);
}
printProduct({ name: "Mouse", price: 500, stock: 20 });
