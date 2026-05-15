// Basic async/await examples

const getMessage = () => Promise.resolve("Data loaded successfully");

async function showMessage() {
  const message = await getMessage();
  console.log(message);
}

showMessage();

async function returnValue() {
  return 100;
}

returnValue().then(value => console.log(value)); // 100
