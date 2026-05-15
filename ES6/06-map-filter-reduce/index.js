// ES6 Array Methods - Runnable Interview Examples

const products = [
  { id: 1, name: "Mouse", price: 500, category: "Accessories", stock: 20 },
  { id: 2, name: "Keyboard", price: 1200, category: "Accessories", stock: 0 },
  { id: 3, name: "Monitor", price: 9000, category: "Display", stock: 5 }
];

console.log("--- map: transform data ---");
const productNames = products.map(product => product.name);
console.log(productNames); // [ 'Mouse', 'Keyboard', 'Monitor' ]

console.log("\n--- filter: select data ---");
const availableProducts = products.filter(product => product.stock > 0);
console.log(availableProducts);

console.log("\n--- reduce: calculate total inventory value ---");
const inventoryValue = products.reduce((total, product) => {
  return total + product.price * product.stock;
}, 0);
console.log(inventoryValue); // 55000

console.log("\n--- find: get first match ---");
const monitor = products.find(product => product.name === "Monitor");
console.log(monitor);

console.log("\n--- some: at least one match ---");
const hasOutOfStock = products.some(product => product.stock === 0);
console.log(hasOutOfStock); // true

console.log("\n--- every: all match ---");
const allHavePrice = products.every(product => product.price > 0);
console.log(allHavePrice); // true

console.log("\n--- chaining methods ---");
const availableAccessoryNames = products
  .filter(product => product.category === "Accessories")
  .filter(product => product.stock > 0)
  .map(product => product.name);
console.log(availableAccessoryNames); // [ 'Mouse' ]
