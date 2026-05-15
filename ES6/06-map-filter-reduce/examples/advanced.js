// Advanced array method examples

const employees = [
  { name: "Amit", department: "IT", salary: 60000, active: true },
  { name: "Sara", department: "HR", salary: 45000, active: true },
  { name: "Neha", department: "IT", salary: 75000, active: false },
  { name: "Ravi", department: "Sales", salary: 50000, active: true }
];

const activeItEmployees = employees
  .filter(employee => employee.active)
  .filter(employee => employee.department === "IT")
  .map(employee => employee.name);
console.log(activeItEmployees); // [ 'Amit' ]

const salaryByDepartment = employees.reduce((result, employee) => {
  result[employee.department] = (result[employee.department] || 0) + employee.salary;
  return result;
}, {});
console.log(salaryByDepartment);

console.log(employees.some(employee => !employee.active)); // true
console.log(employees.every(employee => employee.salary > 0)); // true
