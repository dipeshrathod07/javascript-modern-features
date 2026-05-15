# ES6 Async/Await

## Introduction and Definition
`async` and `await` provide a cleaner syntax for working with Promises. An `async` function always returns a Promise, and `await` pauses execution inside that function until a Promise settles.

```js
async function getUser() {
  const user = await fetchUser();
  return user;
}
```

## Why This Feature Was Introduced
Promises improved callback-based asynchronous code, but long `.then()` chains could still become hard to read. `async/await` lets developers write asynchronous code that looks similar to synchronous code.

## Relationship Between Promises and Async/Await
`async/await` is built on top of Promises.

```js
async function greet() {
  return "Hello";
}

greet().then(message => console.log(message));
```

The return value of an async function is wrapped in a resolved Promise. If an error is thrown, the returned Promise is rejected.

## Syntax Explanation
```js
async function loadData() {
  try {
    const data = await getData();
    console.log(data);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("Done");
  }
}
```

- `async` is used before a function declaration or expression.
- `await` can be used inside async functions.
- `try/catch` handles async errors.
- Async functions return Promises.

## Real-World Use Cases
- API calls.
- Loading user dashboards.
- Reading files.
- Database queries.
- Payment and order flows.
- Parallel data fetching with `Promise.all()`.

## Multiple Practical Examples
Sequential execution:
```js
const user = await getUser();
const orders = await getOrders(user.id);
```

Parallel execution:
```js
const [user, settings] = await Promise.all([getUser(), getSettings()]);
```

Error handling:
```js
try {
  const data = await fetchData();
} catch (error) {
  console.log(error.message);
}
```

## Comparison With Older JavaScript Approaches
Promise chain:
```js
getUser()
  .then(user => getOrders(user.id))
  .then(orders => console.log(orders))
  .catch(error => console.log(error));
```

Async/await:
```js
try {
  const user = await getUser();
  const orders = await getOrders(user.id);
  console.log(orders);
} catch (error) {
  console.log(error);
}
```

## Sequential vs Parallel Execution
Sequential is used when the second task depends on the first.

```js
const user = await getUser();
const orders = await getOrders(user.id);
```

Parallel is used when tasks are independent.

```js
const [products, categories] = await Promise.all([getProducts(), getCategories()]);
```

## Common Mistakes
- Forgetting that async functions return Promises.
- Using `await` outside an async function in older environments.
- Running independent tasks sequentially instead of in parallel.
- Forgetting `try/catch` for error handling.
- Using `await` inside `forEach`, which does not wait as expected.

## Best Practices
- Use `try/catch` around awaited operations that can fail.
- Use `Promise.all()` for independent tasks.
- Keep async functions focused and readable.
- Return meaningful values from async functions.
- Avoid unnecessary `await` when returning a Promise directly.

## Common Interview Questions and Answers

### What is async/await?
It is syntax built on Promises that makes asynchronous code easier to read.

### What does an async function return?
It always returns a Promise.

### What does await do?
It waits for a Promise to settle and returns the fulfilled value or throws the rejection.

### How do you handle errors with async/await?
Use `try/catch`.

### Sequential vs parallel await?
Sequential waits one task after another. Parallel starts tasks together with `Promise.all()`.

## Summary Table
| Concept | Description |
|---|---|
| `async` | Declares a function that returns a Promise |
| `await` | Waits for a Promise inside async function |
| `try/catch` | Handles async errors |
| Sequential | Tasks run one after another |
| Parallel | Independent tasks run together |
| `Promise.all()` | Waits for all Promises in parallel |

## Key Takeaways
- Async/await is Promise-based.
- Async functions always return Promises.
- Use `try/catch` for clean error handling.
- Use parallel execution for independent async tasks.
