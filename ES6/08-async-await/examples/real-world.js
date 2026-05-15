// Real-world async/await examples

const fetchCustomer = () => Promise.resolve({ id: 1, name: "Neha" });
const fetchOrders = customerId => Promise.resolve([
  { id: 101, amount: 1200, customerId },
  { id: 102, amount: 800, customerId }
]);
const fetchOffers = () => Promise.resolve(["10% cashback", "Free delivery"]);

async function loadDashboard() {
  try {
    const customer = await fetchCustomer();
    const [orders, offers] = await Promise.all([
      fetchOrders(customer.id),
      fetchOffers()
    ]);

    const total = orders.reduce((sum, order) => sum + order.amount, 0);
    console.log(`${customer.name} has ${orders.length} orders worth Rs.${total}`);
    console.log(`Available offers: ${offers.join(", ")}`);
  } catch (error) {
    console.log("Dashboard failed to load", error.message);
  }
}

loadDashboard();
