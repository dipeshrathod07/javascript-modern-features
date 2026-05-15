// Basic array method examples

const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(number => number * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

const evenNumbers = numbers.filter(number => number % 2 === 0);
console.log(evenNumbers); // [2, 4]

const total = numbers.reduce((sum, number) => sum + number, 0);
console.log(total); // 15

const firstGreaterThanThree = numbers.find(number => number > 3);
console.log(firstGreaterThanThree); // 4

console.log(numbers.some(number => number > 4)); // true
console.log(numbers.every(number => number > 0)); // true
