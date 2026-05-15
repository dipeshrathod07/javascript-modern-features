// Basic ES module examples
// Save these as separate files in a module-enabled project.

console.log(`// math.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

// app.js
import { add, subtract } from "./math.js";
console.log(add(5, 3));
console.log(subtract(5, 3));`);
