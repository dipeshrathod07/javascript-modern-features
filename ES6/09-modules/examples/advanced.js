// Advanced ES module examples
// These snippets show default export, aliases, and re-exporting.

console.log(`// logger.js
export default function logger(message) {
  console.log(`[LOG]: ${message}`);
}

// math.js
export const add = (a, b) => a + b;

// index.js
export { add as sum } from "./math.js";
export { default as logger } from "./logger.js";

// app.js
import { sum, logger } from "./index.js";
logger(sum(10, 20));`);
