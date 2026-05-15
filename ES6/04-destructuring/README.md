# ES6 Destructuring

## Introduction and Definition
Destructuring is an ES6 syntax that extracts values from arrays or properties from objects into variables.

```js
const user = { name: "Amit", age: 25 };
const { name, age } = user;
```

## Why This Feature Was Introduced
Before ES6, developers repeatedly accessed object properties or array indexes. Destructuring reduces repetition and makes code easier to read.

## Syntax Explanation
Object destructuring:
```js
const { name, role } = user;
```

Array destructuring:
```js
const [first, second] = numbers;
```

Default values:
```js
const { country = "India" } = user;
```

Variable renaming:
```js
const { name: userName } = user;
```

Nested destructuring:
```js
const { address: { city } } = user;
```

Function parameter destructuring:
```js
function printUser({ name, role }) {
  console.log(name, role);
}
```

## Real-World Use Cases
- Extracting API response data.
- Reading React props.
- Handling function options.
- Swapping variables.
- Pulling values from arrays returned by functions.

## Multiple Practical Examples
```js
const product = { id: 1, name: "Mouse", price: 500 };
const { name, price } = product;
console.log(`${name}: ${price}`);
```

```js
const colors = ["red", "green", "blue"];
const [primary, secondary] = colors;
```

```js
const { role = "User" } = {};
```

## Comparison With Older JavaScript Approaches
Older JavaScript:
```js
var name = user.name;
var email = user.email;
```

ES6:
```js
const { name, email } = user;
```

## Common Mistakes
- Destructuring from `undefined` or `null`.
- Thinking object destructuring works by position. It works by property name.
- Forgetting defaults apply only when value is `undefined`.
- Making nested destructuring too complex.

## Best Practices
- Use destructuring when it improves readability.
- Add defaults for optional values.
- Rename variables when needed to avoid conflicts.
- Avoid deeply nested destructuring in function parameters.

## Common Interview Questions and Answers

### What is destructuring?
It is syntax for extracting array values or object properties into variables.

### Object vs array destructuring?
Object destructuring matches property names. Array destructuring matches positions.

### How do default values work?
Defaults are used when the extracted value is `undefined`.

### How do you rename variables?
Use `const { name: userName } = user;`.

### Why use parameter destructuring?
It makes functions cleaner when receiving objects with many properties.

## Summary Table
| Feature | Example | Notes |
|---|---|---|
| Object | `{ name } = user` | Matches by key |
| Array | `[first] = list` | Matches by position |
| Default | `{ role = "User" }` | For undefined |
| Rename | `{ name: userName }` | Avoids conflicts |
| Nested | `{ address: { city } }` | Use carefully |

## Key Takeaways
- Destructuring reduces repetitive access.
- Objects match by property name; arrays by position.
- Defaults, renaming, and parameter destructuring are common interview topics.
