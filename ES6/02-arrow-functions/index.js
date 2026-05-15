// ES6 Arrow Functions - Runnable Interview Examples

console.log("--- Traditional function vs arrow function ---");
function addTraditional(a, b) {
  return a + b;
}
const addArrow = (a, b) => a + b;
console.log(addTraditional(5, 3)); // 8
console.log(addArrow(5, 3)); // 8

console.log("\n--- Syntax variations ---");
const sayHello = () => "Hello";
const square = number => number * number;
const multiply = (a, b) => a * b;
console.log(sayHello()); // Hello
console.log(square(4)); // 16
console.log(multiply(4, 5)); // 20

console.log("\n--- Implicit return vs explicit return ---");
const implicitTotal = (price, tax) => price + tax;
const explicitTotal = (price, tax) => {
  const total = price + tax;
  return total;
};
console.log(implicitTotal(100, 18)); // 118
console.log(explicitTotal(100, 18)); // 118

console.log("\n--- Returning objects ---");
const createProduct = (name, price) => ({ name, price, inStock: true });
console.log(createProduct("Keyboard", 1200));

console.log("\n--- Lexical this ---");
const trainer = {
  name: "Priya",
  topics: ["ES6", "React", "Node"],
  printTopics() {
    this.topics.forEach(topic => {
      console.log(`${this.name} teaches ${topic}`);
    });
  }
};
trainer.printTopics();

console.log("\n--- Real-world callback example ---");
const prices = [100, 250, 400];
const pricesWithGst = prices.map(price => price + price * 0.18);
console.log(pricesWithGst); // [118, 295, 472]
