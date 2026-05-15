// Basic spread and rest examples

const numbers = [1, 2, 3];
const moreNumbers = [4, 5, 6];
const allNumbers = [...numbers, ...moreNumbers];
console.log(allNumbers); // [1, 2, 3, 4, 5, 6]

const user = { name: "Sara", city: "Mumbai" };
const updatedUser = { ...user, city: "Delhi" };
console.log(updatedUser);

function addAll(...values) {
  return values.reduce((total, value) => total + value, 0);
}
console.log(addAll(5, 10, 15)); // 30
