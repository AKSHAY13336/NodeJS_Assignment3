// exercise4.js

const users = [
  { name: "Akshay", age: 21, salary: 30000 },
  { name: "Rahul", age: 17, salary: 15000 },
  { name: "Priya", age: 25, salary: 50000 },
  { name: "Anjali", age: 19, salary: 20000 }
];

// 1. Filter adults
// 2. Get their salaries
// 3. Sum salaries

const totalAdultSalary = users
  .filter(user => user.age >= 18)
  .map(user => user.salary)
  .reduce((sum, salary) => sum + salary, 0);

console.log("Total Salary of Adults:", totalAdultSalary);
