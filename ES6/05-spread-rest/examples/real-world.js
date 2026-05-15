// Real-world spread and rest examples

const cart = [
  { id: 1, name: "Mouse", quantity: 1 },
  { id: 2, name: "Keyboard", quantity: 1 }
];
const newItem = { id: 3, name: "Monitor", quantity: 1 };
const updatedCart = [...cart, newItem];
console.log(updatedCart);

const existingProduct = { id: 1, name: "Mouse", price: 500, stock: 10 };
const stockUpdatedProduct = { ...existingProduct, stock: existingProduct.stock - 1 };
console.log(stockUpdatedProduct);

function buildErrorMessage(errorCode, ...details) {
  return `Error ${errorCode}: ${details.join(" | ")}`;
}
console.log(buildErrorMessage(400, "Invalid email", "Password is required"));
