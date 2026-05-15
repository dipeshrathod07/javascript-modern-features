// Real-world destructuring examples

const product = {
  id: "P100",
  name: "Laptop",
  price: 55000,
  inventory: { warehouse: "Ahmedabad", quantity: 12 }
};

function createInvoiceLine({ name, price, inventory: { quantity } }) {
  return `${name} | Price: ${price} | Available: ${quantity}`;
}
console.log(createInvoiceLine(product));

const routeParams = { productId: "P100", tab: undefined };
const { productId, tab = "overview" } = routeParams;
console.log(`Open ${tab} tab for product ${productId}`);
