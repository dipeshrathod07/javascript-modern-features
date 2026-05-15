// ES6 Async/Await - Runnable Interview Examples

const delay = (value, ms, shouldFail = false) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail ? reject(new Error(value)) : resolve(value);
    }, ms);
  });
};

console.log("--- Async functions return Promises ---");
async function greet() {
  return "Hello from async function";
}
greet().then(message => console.log(message)); // Hello from async function

console.log("--- Basic await with try/catch ---");
async function loadUser() {
  try {
    const user = await delay({ id: 1, name: "Asha" }, 100);
    console.log(`Loaded user: ${user.name}`);
  } catch (error) {
    console.log(`Error: ${error.message}`);
  }
}
loadUser();

console.log("--- Sequential execution ---");
async function sequentialFlow() {
  const user = await delay({ id: 10, name: "Ravi" }, 100);
  const orders = await delay(["Order-1", "Order-2"], 100);
  console.log(`${user.name} orders: ${orders.join(", ")}`);
}
sequentialFlow();

console.log("--- Parallel execution with Promise.all ---");
async function parallelFlow() {
  const [products, categories] = await Promise.all([
    delay(["Laptop", "Mouse"], 150),
    delay(["Electronics", "Accessories"], 120)
  ]);
  console.log("Products:", products);
  console.log("Categories:", categories);
}
parallelFlow();

console.log("--- Error handling ---");
async function failingFlow() {
  try {
    await delay("Payment failed", 80, true);
  } catch (error) {
    console.log(`Handled error: ${error.message}`);
  }
}
failingFlow();
