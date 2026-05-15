// Real-world arrow function examples

const cart = [
  { item: "Mouse", price: 500, quantity: 2 },
  { item: "Keyboard", price: 1200, quantity: 1 },
  { item: "Monitor", price: 9000, quantity: 1 }
];

const lineItems = cart.map(product => ({
  item: product.item,
  total: product.price * product.quantity
}));

const payableAmount = lineItems.reduce((sum, item) => sum + item.total, 0);
console.log(lineItems);
console.log(`Payable Amount: ${payableAmount}`);

const sendEmail = (email, message) => {
  console.log(`Sending email to ${email}: ${message}`);
};
sendEmail("student@example.com", "Your ES6 arrow functions lesson is ready.");
