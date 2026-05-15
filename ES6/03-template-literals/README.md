# ES6 Template Literals

## Introduction and Definition
Template literals are ES6 strings written with backticks. They support string interpolation, multi-line strings, embedded expressions, and tagged templates.

```js
const name = "Ravi";
console.log(`Hello, ${name}`);
```

## Why This Feature Was Introduced
Before ES6, dynamic strings required `+` concatenation and multi-line strings required `\n`. Template literals make dynamic strings cleaner, safer to read, and easier to maintain.

## Syntax Explanation
```js
const message = `Hello`;
const greeting = `Hello, ${name}`;
const total = `Total: ${price * quantity}`;
```

- Use backticks instead of single or double quotes.
- Use `${}` for variables and expressions.
- Line breaks are preserved naturally.
- Tagged templates pass string parts and values to a function.

## Real-World Use Cases
- Dynamic log messages.
- Email and SMS templates.
- HTML snippets.
- SQL or GraphQL query strings.
- User-facing status messages.

## Multiple Practical Examples
```js
const user = "Anjali";
const role = "Admin";
console.log(`${user} is logged in as ${role}.`);
```

```js
const html = `
  <article>
    <h2>Product</h2>
    <p>Price: 500</p>
  </article>
`;
```

```js
const stock = 0;
console.log(`Status: ${stock > 0 ? "Available" : "Out of stock"}`);
```

## Comparison With Older JavaScript Approaches
Older JavaScript:
```js
var message = "Hello " + name + ", your total is " + total;
```

ES6:
```js
const message = `Hello ${name}, your total is ${total}`;
```

## Tagged Templates Overview
Tagged templates let a function process the template before the final string is created.

```js
function upper(strings, value) {
  return `${strings[0]}${value.toUpperCase()}`;
}
console.log(upper`Hello ${"world"}`); // Hello WORLD
```

## Common Mistakes
- Using quotes instead of backticks.
- Forgetting `${}` around variables.
- Putting complex business logic inside `${}`.
- Injecting unsafe user input into HTML.

## Best Practices
- Use template literals for dynamic strings.
- Keep embedded expressions simple.
- Sanitize user input before building HTML.
- Prefer template literals over long concatenation.

## Common Interview Questions and Answers

### What are template literals?
Template literals are ES6 strings enclosed in backticks that support interpolation and multi-line strings.

### How do you interpolate variables?
Use `${variableName}` inside backticks.

### Can template literals contain expressions?
Yes. Any valid JavaScript expression can be used inside `${}`.

### What are tagged templates?
Tagged templates call a function with string parts and interpolated values for custom processing.

### Are template literals automatically secure?
No. They improve readability, but unsafe input still needs sanitization.

## Summary Table
| Feature | Old Approach | ES6 Template Literal |
|---|---|---|
| Dynamic string | `+` concatenation | `${}` interpolation |
| Multi-line text | `\n` | Natural line breaks |
| Expressions | Hard to read | Inside `${}` |
| Custom formatting | Manual function calls | Tagged templates |

## Key Takeaways
- Backticks are required for template literals.
- `${}` supports variables and expressions.
- Multi-line strings become much easier.
- Tagged templates are advanced but interview-relevant.
