// Section 1-Basic Array Operations
// Que1. Create and Display an Array
let fruits= ["Apple","Banana","Mango","Orange","Grapes"];
console.log(fruits);

// Que2. Add an Element Using push()
let arr = ["HTML", "CSS"];

arr.push("JavaScript");

console.log(arr);

// Que3.Remove an Element Using pop()
let arr = ["HTML", "CSS", "JavaScript"];

arr.pop();

console.log(arr);

// Que4. Remove the First Element Using shift()
let arr = ["Red", "Blue", "Green"];

arr.shift();

console.log(arr);

// Que5. Add an Element at the Beginning
let arr = ["CSS", "JavaScript"];

arr.unshift("HTML");

console.log(arr);

// Section 2 — splice() and slice()
// Que7. Remove an Element Using splice()
let arr = ["HTML", "CSS", "JavaScript", "React"];

arr.splice(1, 1);

console.log(arr);

// Que8. Add an Element Using splice()
let arr = ["HTML", "JavaScript"];

arr.splice(1, 0, "CSS");

console.log(arr);

// Que9. Replace an Array Element
let arr = ["HTML", "CSS", "Java"];

arr.splice(2, 1, "JavaScript");

console.log(arr);

// Que10. Extract Part of an Array
let arr = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

let result = arr.slice(1, 4);

console.log(result);

// Que11. Create a Copy Using slice()
let arr = ["HTML", "CSS", "JavaScript"];

let copy = arr.slice();

console.log(copy);

// Section 3 — Searching in Arrays
// Que12. Find the Index of an Element
let arr = ["HTML", "CSS", "JavaScript", "React"];

let index = arr.indexOf("JavaScript");

console.log(index);

// Que13. Find an Element Using indexOf()
let languages = ["HTML", "CSS", "JavaScript", "React", "Python"];

let position = languages.indexOf("React");

console.log(position);

// Que14. Find an Object Using find()
let users = [
    { name: "Rahul", age: 20 },
    { name: "Priya", age: 22 },
];

let user = users.find(function(user) {
    return user.name === "Rahul";
});

console.log(user);

// Que15. Find an Index Using findIndex()
let users = [
    { name: "Rahul", age: 20 },
    { name: "Priya", age: 22 },
];

let index = users.findIndex(function(user) {
    return user.name === "Priya";
});

console.log(index);

// Section 4 — Other Array Methods
// Que16. Flatten a Nested Array
let arr = [1, 2, [3, 4]];

let result = arr.flat();

console.log(result);

// Que17. Flatten a Multi-Level Array
let arr = [1, [2, [3, 4]]];

let result = arr.flat(2);

console.log(result);

// Que18. Display Every Element Using forEach()
let colors = ["Red", "Blue", "Green", "Yellow", "Black"];

colors.forEach(function(color) {
    console.log(color);
});

// Que19. Display Elements with Their Index
let languages = ["HTML", "CSS", "JavaScript", "React"];

languages.forEach(function(language, index) {
    console.log(index, language);
});

// Que20. Update an Array Using Multiple Methods
let arr = ["HTML", "CSS", "JavaScript"];

arr.push("React");
arr.shift();

console.log(arr);