// Advanced Promise examples

const wait = (value, ms, shouldReject = false) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldReject ? reject(value) : resolve(value);
    }, ms);
  });
};

wait(10, 100)
  .then(number => number * 2)
  .then(number => number + 5)
  .then(result => console.log(`Chained result: ${result}`))
  .catch(error => console.log(`Chain error: ${error}`));

Promise.all([wait("A", 100), wait("B", 150)])
  .then(results => console.log("All results:", results));

Promise.allSettled([wait("Done", 50), wait("Broken", 60, true)])
  .then(results => console.log("Settled results:", results));
