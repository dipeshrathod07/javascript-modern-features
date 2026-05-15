// Real-world ES module organization example

console.log(`// constants/roles.js
export const ROLES = {
  ADMIN: "Admin",
  STAFF: "Staff"
};

// utils/formatCurrency.js
export const formatCurrency = amount => `Rs.${amount.toFixed(2)}`;

// services/productService.js
export default function getProduct() {
  return { id: 1, name: "Laptop", price: 55000 };
}

// app.js
import getProduct from "./services/productService.js";
import { formatCurrency } from "./utils/formatCurrency.js";
import { ROLES } from "./constants/roles.js";

const product = getProduct();
console.log(`${product.name}: ${formatCurrency(product.price)}`);
console.log(`Allowed role: ${ROLES.ADMIN}`);`);
