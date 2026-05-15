# ES6 Promises

## Introduction and Definition
A Promise is a JavaScript object that represents the eventual result of an asynchronous operation. The result may be successful or failed.

```js
const promise = new Promise((resolve, reject) => {
  resolve("Data loaded");
});
```

## Why This Feature Was Introduced
Before Promises, asynchronous JavaScript often used nested callbacks. This made code hard to read, hard to debug, and easy to break. Promises provide a cleaner way to handle async success, failure, chaining, and centralized error handling.

## Promise States
| State | Meaning |
|---|---|
| Pending | Initial state; operation is still running |
| Fulfilled | Operation completed successfully |
| Rejected | Operation failed |

A Promise can move from pending to fulfilled or rejected only once.

## Syntax Explanation
```js
const task = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Success result");
  } else {
    reject("Failure reason");
  }
});

task
  .then(result => console.log(result))
  .catch(error => console.log(error))
  .finally(() => console.log("Done"));
```

- `resolve(value)` fulfills the Promise.
- `reject(reason)` rejects the Promise.
- `.then()` handles success.
- `.catch()` handles errors.
- `.finally()` runs after success or failure.

## Real-World Use Cases
- API calls.
- Reading files.
- Database operations.
- Timers and delayed tasks.
- Payment processing.
- Loading multiple resources in parallel.

## Multiple Practical Examples
```js
function getUser() {
  return Promise.resolve({ id: 1, name: "Asha" });
}

getUser().then(user => console.log(user.name));
```

```js
Promise.all([getUser(), getOrders()])
  .then(([user, orders]) => console.log(user, orders));
```

```js
Promise.race([slowApi(), fastApi()])
  .then(result => console.log(result));
```

## Comparison With Older JavaScript Approaches
Callback style:
```js
getUser(function (error, user) {
  if (error) {
    console.log(error);
    return;
  }
  getOrders(user.id, function (error, orders) {
    if (error) console.log(error);
    else console.log(orders);
  });
});
```

Promise style:
```js
getUser()
  .then(user => getOrders(user.id))
  .then(orders => console.log(orders))
  .catch(error => console.log(error));
```

## Promise Utility Methods
| Method | Purpose |
|---|---|
| `Promise.all()` | Waits for all Promises; rejects if one rejects |
| `Promise.race()` | Settles as soon as the first Promise settles |
| `Promise.allSettled()` | Waits for all Promises and returns every result |
| `Promise.any()` | Resolves with the first fulfilled Promise; rejects if all reject |

## Common Mistakes
- Forgetting to return a Promise inside `.then()`.
- Not adding `.catch()` for error handling.
- Creating unnecessary Promises around already Promise-based APIs.
- Assuming `Promise.all()` continues successfully when one Promise rejects.
- Confusing `Promise.race()` with fastest successful result; it can also reject first.

## Best Practices
- Always handle errors with `.catch()` or `try/catch` with async/await.
- Return Promises from functions for composability.
- Use `Promise.all()` for independent parallel tasks.
- Use `Promise.allSettled()` when you need all outcomes.
- Keep Promise chains flat by returning Promises.

## Common Interview Questions and Answers

### What is a Promise?
A Promise is an object representing the eventual success or failure of an asynchronous operation.

### What are the Promise states?
Pending, fulfilled, and rejected.

### Difference between `.then()` and `.catch()`?
`.then()` handles fulfillment. `.catch()` handles rejection or errors thrown in the chain.

### What does `.finally()` do?
It runs after the Promise settles, regardless of success or failure.

### Difference between `Promise.all()` and `Promise.allSettled()`?
`Promise.all()` rejects immediately if any Promise rejects. `Promise.allSettled()` waits for every Promise and returns each status.

### Difference between `Promise.race()` and `Promise.any()`?
`Promise.race()` settles with the first settled Promise, fulfilled or rejected. `Promise.any()` resolves with the first fulfilled Promise and rejects only if all reject.

## Summary Table
| Concept | Description |
|---|---|
| Promise | Represents future async result |
| Pending | Still running |
| Fulfilled | Completed successfully |
| Rejected | Failed |
| `.then()` | Success handler |
| `.catch()` | Error handler |
| `.finally()` | Cleanup handler |
| `Promise.all()` | All must fulfill |
| `Promise.race()` | First settled wins |
| `Promise.any()` | First fulfilled wins |

## Key Takeaways
- Promises make async code more manageable than nested callbacks.
- A Promise settles only once.
- Chaining depends on returning values or Promises from `.then()`.
- Promise utility methods are common interview topics.
