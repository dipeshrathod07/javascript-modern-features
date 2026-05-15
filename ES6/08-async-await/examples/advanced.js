// Advanced async/await examples

const wait = (value, ms, shouldReject = false) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldReject ? reject(new Error(value)) : resolve(value);
    }, ms);
  });
};

async function loadSequentially() {
  const first = await wait("First task", 100);
  const second = await wait("Second task", 100);
  console.log(first, second);
}

async function loadInParallel() {
  const [first, second] = await Promise.all([
    wait("First parallel task", 100),
    wait("Second parallel task", 100)
  ]);
  console.log(first, second);
}

async function handleFailure() {
  try {
    await wait("Server error", 50, true);
  } catch (error) {
    console.log(`Caught: ${error.message}`);
  }
}

loadSequentially();
loadInParallel();
handleFailure();
