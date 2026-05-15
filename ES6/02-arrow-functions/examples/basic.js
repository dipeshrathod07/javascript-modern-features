// Basic arrow function examples

const greet = () => "Good morning";
const double = number => number * 2;
const add = (a, b) => a + b;

console.log(greet()); // Good morning
console.log(double(10)); // 20
console.log(add(15, 5)); // 20

const calculateDiscount = (price, discountPercent) => {
  const discount = price * discountPercent / 100;
  return price - discount;
};
console.log(calculateDiscount(1000, 10)); // 900
