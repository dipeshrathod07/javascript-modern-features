// Basic destructuring examples

const person = { name: "Kiran", age: 28, city: "Pune" };
const { name, age } = person;
console.log(name); // Kiran
console.log(age); // 28

const languages = ["JavaScript", "Python", "Java"];
const [primaryLanguage, secondaryLanguage] = languages;
console.log(primaryLanguage); // JavaScript
console.log(secondaryLanguage); // Python
