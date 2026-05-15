// ES6 Modules - Interview-Focused Notes
// To run real ES modules in Node, use .mjs files or set "type": "module" in package.json.
// This file keeps examples as strings so it can run safely in any Node setup.

console.log("--- Named export example ---");
console.log(`// math.js
export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;

// app.js
import { add, multiply } from "./math.js";
console.log(add(2, 3));`);

console.log("\n--- Default export example ---");
console.log(`// logger.js
export default function logger(message) {
  console.log(message);
}

// app.js
import logger from "./logger.js";
logger("Application started");`);

console.log("\n--- Import alias example ---");
console.log(`import { add as sum } from "./math.js";
console.log(sum(10, 20));`);

console.log("\n--- Re-export example ---");
console.log(`// index.js
export { add, multiply } from "./math.js";
export { default as logger } from "./logger.js";`);

console.log("\n--- Real-world organization ---");
console.log(`src/
  services/userService.js
  utils/formatCurrency.js
  constants/roles.js
  index.js`);
