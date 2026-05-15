# ES6: var, let, and const

This module explains how JavaScript stores variables using `var`, `let`, and `const`.

## What are var, let, and const?

`var`, `let`, and `const` are keywords used to declare variables in JavaScript.

```js
var oldStyle = "Available before ES6";
let canChange = "Use when reassignment is needed";
const cannotBeReassigned = "Use by default";
```

`var` is the older way to declare variables.

`let` and `const` were introduced in ES6 to make variable behavior clearer and safer.

## Why were let and const introduced in ES6?

Before ES6, JavaScript mainly used `var`. The problem is that `var` has behavior that can surprise beginners:

- It is function-scoped, not block-scoped.
- It can be re-declared in the same scope.
- It is hoisted and initialized with `undefined`.

ES6 introduced `let` and `const` to give JavaScript cleaner rules:

- `let` is used when a variable value needs to change.
- `const` is used when the variable binding should not be reassigned.
- Both are block-scoped.
- Both help avoid accidental bugs.

This is closer to how a C# developer expects variables inside `{ }` blocks to behave.

## Function scope vs block scope

### Function scope

A function-scoped variable is available anywhere inside the function where it is declared.

`var` is function-scoped.

```js
function showVarScope() {
  if (true) {
    var message = "I am declared inside an if block";
  }

  console.log(message);
}

showVarScope();
// Output: I am declared inside an if block
```

Even though `message` was declared inside the `if` block, it is still available outside that block because `var` ignores block scope.

### Block scope

A block-scoped variable is available only inside the nearest `{ }` block.

`let` and `const` are block-scoped.

```js
function showLetScope() {
  if (true) {
    let message = "I am block-scoped";
    console.log(message);
  }

  // console.log(message); // ReferenceError
}
```

This is similar to C#:

```csharp
if (true)
{
    string message = "Available only inside this block";
}

// Console.WriteLine(message); // Not available here
```

## Hoisting behavior

Hoisting means JavaScript processes declarations before code execution.

However, `var`, `let`, and `const` behave differently.

### var hoisting

`var` is hoisted and initialized with `undefined`.

```js
console.log(username);
var username = "Dipesh";

// Output: undefined
```

JavaScript behaves roughly like this:

```js
var username;
console.log(username);
username = "Dipesh";
```

### let and const hoisting

`let` and `const` are also hoisted, but they are not initialized immediately.

```js
console.log(age);
let age = 24;

// ReferenceError
```

The time between entering the scope and reaching the declaration line is called the Temporal Dead Zone.

## Temporal Dead Zone (TDZ)

The Temporal Dead Zone is the area of code where a `let` or `const` variable exists but cannot be accessed yet.

```js
{
  // TDZ starts here for language
  // console.log(language); // ReferenceError

  let language = "JavaScript";
  console.log(language);
}
```

TDZ helps catch mistakes early. Instead of quietly returning `undefined`, JavaScript throws an error.

## Re-declaration and reassignment rules

### var

`var` can be re-declared and reassigned.

```js
var city = "Pune";
var city = "Mumbai";
city = "Ahmedabad";

console.log(city);
// Output: Ahmedabad
```

### let

`let` cannot be re-declared in the same scope, but it can be reassigned.

```js
let count = 1;
count = 2;

console.log(count);
// Output: 2

// let count = 3; // SyntaxError in the same scope
```

### const

`const` cannot be re-declared or reassigned.

```js
const appName = "Learning ES6";

// appName = "React App"; // TypeError
// const appName = "Another App"; // SyntaxError in the same scope
```

Important: `const` does not make objects immutable.

```js
const user = {
  name: "Dipesh",
  role: "Developer"
};

user.role = "React Learner";

console.log(user);
// Output: { name: 'Dipesh', role: 'React Learner' }
```

The variable `user` cannot point to a different object, but the object itself can still be changed.

## When to use const

Use `const` by default when you do not plan to reassign the variable.

Good examples:

```js
const baseUrl = "https://api.example.com";
const user = { name: "Dipesh" };
const numbers = [1, 2, 3];
```

This does not mean the value is deeply immutable. Arrays and objects can still be updated.

```js
const numbers = [1, 2, 3];
numbers.push(4);

console.log(numbers);
// Output: [1, 2, 3, 4]
```

Use `const` for imports, configuration values, functions, objects, arrays, and values that should keep the same binding.

## When to use let

Use `let` when the variable must be reassigned.

```js
let total = 0;

total = total + 100;
total = total + 50;

console.log(total);
// Output: 150
```

Common examples:

- Loop counters
- Running totals
- Values that change after a condition
- Variables assigned later in a workflow

```js
let status;

if (total > 100) {
  status = "Approved";
} else {
  status = "Pending";
}
```

## Why var is generally avoided

Modern JavaScript code usually avoids `var` because it can lead to unexpected behavior.

```js
if (true) {
  var message = "This leaks outside the block";
}

console.log(message);
// Output: This leaks outside the block
```

This can make code harder to reason about, especially in larger applications such as React apps.

Prefer:

- `const` by default
- `let` when reassignment is needed
- Avoid `var` in modern code

## Practical examples

### React-style constant data

```js
const userName = "Dipesh";
const isLoggedIn = true;
```

These values are not reassigned, so `const` is a good fit.

### Changing state-like value

```js
let selectedTab = "home";
selectedTab = "profile";
```

The selected tab changes, so `let` is a good fit.

### Loop counter

```js
for (let i = 0; i < 3; i++) {
  console.log(i);
}

// console.log(i); // ReferenceError
```

Using `let` keeps `i` inside the loop block.

## Common interview questions

### 1. What is the difference between var, let, and const?

`var` is function-scoped and can be re-declared. `let` is block-scoped and can be reassigned. `const` is block-scoped and cannot be reassigned.

### 2. Is const immutable?

No. `const` prevents reassignment of the variable binding. It does not make objects or arrays immutable.

### 3. What is hoisting?

Hoisting is JavaScript's behavior of processing declarations before code execution. `var` is initialized with `undefined`, while `let` and `const` stay in the TDZ until their declaration line.

### 4. What is the Temporal Dead Zone?

The TDZ is the period where a `let` or `const` variable exists in scope but cannot be accessed before declaration.

### 5. Why should var be avoided?

Because `var` is function-scoped, allows re-declaration, and can hide bugs by returning `undefined` before assignment.

### 6. Which should I use by default?

Use `const` by default. Use `let` only when reassignment is required.

## Best practices

- Use `const` by default.
- Use `let` when reassignment is needed.
- Avoid `var` in modern JavaScript.
- Declare variables close to where they are used.
- Keep variable scopes as small as possible.
- Do not access variables before declaration.
- Use clear variable names.
- Remember that `const` objects and arrays can still be mutated.

## Summary table

| Feature | var | let | const |
| --- | --- | --- | --- |
| Introduced in | Before ES6 | ES6 | ES6 |
| Scope | Function scope | Block scope | Block scope |
| Can be re-declared in same scope? | Yes | No | No |
| Can be reassigned? | Yes | Yes | No |
| Hoisted? | Yes | Yes | Yes |
| Initial value before declaration | `undefined` | TDZ error | TDZ error |
| Must be initialized when declared? | No | No | Yes |
| Common modern usage | Avoid | Changing values | Default choice |

## Key takeaway

In modern JavaScript, start with `const`. Switch to `let` only when you need reassignment. Avoid `var` unless you are reading older code or learning how older JavaScript worked.
