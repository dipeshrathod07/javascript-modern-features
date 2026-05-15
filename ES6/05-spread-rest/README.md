# ES6 Spread and Rest

## Introduction and Definition
The `...` syntax is used for both spread and rest. Spread expands values. Rest collects values.

```js
const copy = [...numbers];
function sum(...values) {}
```

## Why This Feature Was Introduced
Before ES6, developers used `concat`, `slice`, `Object.assign`, or the `arguments` object. Spread and rest make copying, merging, and variable arguments easier to read.

## Syntax Explanation
Spread with arrays:
```js
const merged = [...arr1, ...arr2];
```

Spread with objects:
```js
const updated = { ...user, active: true };
```

Rest parameters:
```js
function total(...numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}
```

## Real-World Use Cases
- Copying arrays and objects.
- Merging arrays and objects.
- Updating immutable state.
- Passing arrays into functions.
- Accepting unlimited function arguments.

## Multiple Practical Examples
```js
const all = [...frontend, ...backend];
```

```js
const newUser = { ...user, role: "Admin" };
```

```js
function log(level, ...messages) {
  console.log(level, messages);
}
```

## Comparison With Older JavaScript Approaches
Older array merge:
```js
var merged = arr1.concat(arr2);
```

ES6:
```js
const merged = [...arr1, ...arr2];
```

Older arguments:
```js
function sum() {
  return Array.prototype.slice.call(arguments).reduce(function (a, b) {
    return a + b;
  }, 0);
}
```

ES6:
```js
const sum = (...numbers) => numbers.reduce((a, b) => a + b, 0);
```

## Common Mistakes
- Thinking spread makes a deep copy. It makes a shallow copy.
- Mutating nested objects after spreading.
- Confusing spread and rest because both use `...`.
- Placing rest parameters before normal parameters.

## Best Practices
- Use spread for shallow immutable updates.
- Use rest for variable-length arguments.
- Keep rest parameter last.
- Use deep cloning when nested data must be independent.

## Common Interview Questions and Answers

### Difference between spread and rest?
Spread expands values. Rest collects values into an array.

### Does spread create a deep copy?
No. It creates a shallow copy.

### Can rest parameters replace `arguments`?
Yes, and rest parameters are real arrays.

### Can object spread merge objects?
Yes. Later properties overwrite earlier ones.

### Why is spread useful in React?
It helps create new arrays or objects without mutating existing state.

## Summary Table
| Syntax | Name | Purpose |
|---|---|---|
| `[...arr]` | Spread | Copy/expand array |
| `{ ...obj }` | Spread | Copy/merge object |
| `function f(...args)` | Rest | Collect arguments |
| `{ ...obj, key: value }` | Spread update | Override property |

## Key Takeaways
- Same `...` syntax has different meaning by context.
- Spread expands; rest collects.
- Spread is shallow.
- Rest parameters are cleaner than `arguments`.
