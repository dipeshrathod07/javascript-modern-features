// ES6 Promises - Runnable Interview Examples

console.log("--- Creating a Promise ---");
const loadUser = new Promise((resolve, reject) => {
  const userFound = true;

  if (userFound) {
    resolve({ id: 1, name: "Asha" });
  } else {
    reject("User not found");
  }
});

loadUser
  .then(user => {
    console.log(`Loaded user: ${user.name}`); // Loaded user: Asha
    return user.id;
  })
  .then(userId => {
    console.log(`Fetch orders for user id: ${userId}`); // Fetch orders for user id: 1
  })
  .catch(error => {
    console.log(`Error: ${error}`);
  })
  .finally(() => {
    console.log("User loading flow completed");
  });

console.log("--- Promise helper functions ---");
const delay = (message, ms, shouldFail = false) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail ? reject(message) : resolve(message);
    }, ms);
  });
};

Promise.all([
  delay("Profile loaded", 100),
  delay("Orders loaded", 150)
])
  .then(results => console.log("Promise.all:", results))
  .catch(error => console.log("Promise.all error:", error));

Promise.race([
  delay("Slow API", 300),
  delay("Fast API", 50)
]).then(result => console.log("Promise.race:", result));

Promise.allSettled([
  delay("Success task", 80),
  delay("Failed task", 90, true)
]).then(results => console.log("Promise.allSettled:", results));

Promise.any([
  delay("Rejected first", 40, true),
  delay("Fulfilled second", 70)
]).then(result => console.log("Promise.any:", result));
