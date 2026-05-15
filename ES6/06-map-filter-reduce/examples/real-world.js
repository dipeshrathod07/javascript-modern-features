// Real-world business examples with array methods

const orders = [
  { id: 1, customer: "Asha", amount: 1200, status: "paid" },
  { id: 2, customer: "Ravi", amount: 800, status: "pending" },
  { id: 3, customer: "Asha", amount: 2200, status: "paid" },
  { id: 4, customer: "Neha", amount: 1500, status: "cancelled" }
];

const paidOrders = orders.filter(order => order.status === "paid");
console.log(paidOrders);

const paidOrderSummaries = paidOrders.map(order => `${order.customer}: Rs.${order.amount}`);
console.log(paidOrderSummaries);

const paidRevenue = paidOrders.reduce((total, order) => total + order.amount, 0);
console.log(`Paid Revenue: Rs.${paidRevenue}`);

const orderForRavi = orders.find(order => order.customer === "Ravi");
console.log(orderForRavi);

console.log(`Has pending orders: ${orders.some(order => order.status === "pending")}`);
console.log(`All orders have amount: ${orders.every(order => order.amount > 0)}`);
