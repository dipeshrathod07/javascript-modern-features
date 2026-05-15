# ES6 Modules

## Introduction and Definition
JavaScript modules allow code to be split into separate files and reused with `export` and `import`. A module can expose variables, functions, classes, or objects to other files.

```js
export const add = (a, b) => a + b;
import { add } from "./math.js";
```

## Why Modules Were Introduced
Before ES6 modules, JavaScript in browsers commonly relied on global variables, script order, or external systems like CommonJS and AMD. ES6 modules provide a standard way to organize, reuse, and maintain JavaScript code.

## Syntax Explanation
Named export:
```js
export const appName = "Learning App";
export function add(a, b) {
  return a + b;
}
```

Default export:
```js
export default function logger(message) {
  console.log(message);
}
```

Named import:
```js
import { add, appName } from "./utils.js";
```

Default import:
```js
import logger from "./logger.js";
```

Import alias:
```js
import { add as sum } from "./math.js";
```

Re-exporting:
```js
export { add } from "./math.js";
```

## Real-World Use Cases
- Organizing large applications.
- Sharing utility functions.
- Separating API logic from UI logic.
- Creating reusable constants.
- Structuring frontend frameworks like React, Vue, or Angular.

## Multiple Practical Examples
```js
// math.js
export const multiply = (a, b) => a * b;

// app.js
import { multiply } from "./math.js";
console.log(multiply(4, 5));
```

```js
// userService.js
export default function getUser() {
  return { id: 1, name: "Asha" };
}
```

```js
import getCurrentUser, { USER_ROLE } from "./user.js";
```

## Comparison With Older JavaScript Approaches
Older browser approach:
```html
<script src="math.js"></script>
<script src="app.js"></script>
```

This depended on global variables and script order.

ES6 modules:
```js
import { add } from "./math.js";
```

CommonJS approach in Node:
```js
const math = require("./math");
module.exports = { add };
```

ES6 module approach:
```js
import { add } from "./math.js";
export { add };
```

## Common Mistakes
- Forgetting file extensions in browser module imports.
- Mixing named and default import syntax incorrectly.
- Trying to import a named export as default.
- Creating circular dependencies.
- Expecting modules to pollute the global scope.

## Best Practices
- Prefer named exports for utilities.
- Use default exports when a file has one main responsibility.
- Keep modules focused and small.
- Use index files for re-exporting related modules.
- Avoid circular dependencies.
- Use clear names and aliases when needed.

## Common Interview Questions and Answers

### What is a JavaScript module?
A module is a file with its own scope that can export values and import values from other modules.

### Difference between named and default export?
Named exports must be imported with their exported names, unless aliased. Default exports can be imported with any name.

### Can a file have multiple named exports?
Yes. A file can have many named exports.

### Can a file have multiple default exports?
No. A module can have only one default export.

### What is re-exporting?
Re-exporting exports values from another module, often through an index file.

## Summary Table
| Feature | Syntax | Use Case |
|---|---|---|
| Named export | `export const name` | Multiple utilities |
| Default export | `export default value` | Main value from a file |
| Named import | `import { name }` | Import named export |
| Default import | `import name` | Import default export |
| Alias | `import { a as b }` | Avoid name conflict |
| Re-export | `export { a } from` | Barrel/index files |

## Key Takeaways
- ES6 modules make JavaScript code organized and reusable.
- Named and default exports have different import syntax.
- Modules have their own scope.
- Re-exporting helps create clean public APIs.
