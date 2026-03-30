// exercise3.js

const users = [
  { name: "Akshay", salary: 30000 },
  { name: "Rahul", salary: 15000 },
  { name: "Priya", salary: 50000 }
];

// Total salary
const totalSalary = users.reduce((sum, user) => sum + user.salary, 0);

console.log("Total Salary:", totalSalary);
