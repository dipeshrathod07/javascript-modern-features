# ES6 Array Methods: map, filter, reduce, find, some, every

## Introduction and Definition
Modern JavaScript array methods help transform, filter, search, validate, and aggregate array data in a readable way.

## Why These Features Were Introduced
Older JavaScript often used `for` loops for every array task. Array methods make the intent clearer: transform with `map`, select with `filter`, aggregate with `reduce`, and test with `some` or `every`.

## Syntax Explanation
```js
array.map(item => transformedItem);
array.filter(item => condition);
array.reduce((accumulator, item) => accumulator, initialValue);
array.find(item => condition);
array.some(item => condition);
array.every(item => condition);
```

## Real-World Use Cases
- Transforming API data for UI.
- Filtering active users or available products.
- Calculating cart totals.
- Finding records by ID.
- Checking permissions.
- Validating form data.
- Building reports with chained methods.

## Multiple Practical Examples
```js
const names = users.map(user => user.name);
```

```js
const activeUsers = users.filter(user => user.active);
```

```js
const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
```

## Comparison With Older JavaScript Approaches
Older JavaScript:
```js
var active = [];
for (var i = 0; i < users.length; i++) {
  if (users[i].active) active.push(users[i]);
}
```

Modern JavaScript:
```js
const active = users.filter(user => user.active);
```

## Method Guide
- `map()`: transforms every item and returns a new array.
- `filter()`: returns matching items.
- `reduce()`: accumulates to one result.
- `find()`: returns the first matching item.
- `some()`: checks if at least one item matches.
- `every()`: checks if all items match.

## Common Mistakes
- Using `map()` when you do not need the returned array.
- Forgetting `return` inside callback braces.
- Not passing an initial value to `reduce()`.
- Expecting `find()` to return all matches.
- Mutating objects inside callbacks accidentally.

## Best Practices
- Use `map` for transformation.
- Use `filter` for selection.
- Use `reduce` for totals, grouping, and aggregation.
- Always provide an initial value to `reduce`.
- Keep chained methods readable.

## Common Interview Questions and Answers

### Difference between map and filter?
`map` transforms every element and returns the same number of items. `filter` returns only matching items.

### What does reduce do?
It converts an array into a single accumulated result such as a number, object, or array.

### Difference between find and filter?
`find` returns the first match. `filter` returns all matches in an array.

### Difference between some and every?
`some` returns true if at least one item passes. `every` returns true only if all items pass.

### Do these methods mutate the original array?
The methods do not mutate the array directly, but your callback can mutate objects if you write mutating code.

## Summary Table
| Method | Returns | Use Case |
|---|---|---|
| `map` | New array | Transform data |
| `filter` | New array | Select matching items |
| `reduce` | Any value | Aggregate data |
| `find` | Item or undefined | First match |
| `some` | Boolean | At least one match |
| `every` | Boolean | All match |

## Key Takeaways
- Choose the method based on the result you need.
- Array methods make code more expressive than loops for common tasks.
- `reduce` is powerful but should stay readable.
- These methods are extremely common in interviews.
