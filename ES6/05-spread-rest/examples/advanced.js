// Advanced spread and rest examples

const defaultConfig = { theme: "light", pageSize: 10, notifications: true };
const userConfig = { pageSize: 25 };
const finalConfig = { ...defaultConfig, ...userConfig };
console.log(finalConfig);

const students = [
  { name: "A", marks: 80 },
  { name: "B", marks: 95 }
];
const topStudent = { ...students[1], grade: "A+" };
console.log(topStudent);

function logRequest(method, url, ...params) {
  console.log(`Method: ${method}`);
  console.log(`URL: ${url}`);
  console.log(`Params: ${params.join(", ")}`);
}
logRequest("GET", "/products", "page=1", "sort=price");
