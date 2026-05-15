// Advanced template literal examples

const user = {
  name: "Meera",
  role: "Developer",
  active: true
};

const profile = `
User Profile
------------
Name: ${user.name}
Role: ${user.role}
Status: ${user.active ? "Active" : "Inactive"}
`;
console.log(profile);

function currency(strings, amount) {
  return `${strings[0]}INR ${amount.toFixed(2)}`;
}
console.log(currency`Payable amount: ${499.5}`);
