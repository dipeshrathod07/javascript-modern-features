// Real-world template literal examples

const order = {
  id: "ORD-1001",
  customer: "Rahul",
  total: 2599,
  status: "Shipped"
};

const sms = `Hi ${order.customer}, your order ${order.id} of Rs.${order.total} has been ${order.status}.`;
console.log(sms);

const emailTemplate = `
Hello ${order.customer},

Thank you for shopping with us.
Order ID: ${order.id}
Amount: Rs.${order.total}
Status: ${order.status}

Regards,
Support Team
`;
console.log(emailTemplate);
