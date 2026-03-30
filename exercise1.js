// exercise1.js

const users = [
  { name: "Akshay", age: 21 },
  { name: "Rahul", age: 17 },
  { name: "Priya", age: 25 }
];

// Get only names
const names = users.map(user => user.name);

console.log("Names:", names);
