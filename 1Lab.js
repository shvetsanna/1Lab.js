 'use strict';

// 1. Зміннi різних типів
let age = 16;                  // number
let name = "Anna";            // string
let isStudent = true;          // boolean
let nothing = null;            // null
let notAssigned;               // undefined

//Введення змінних у консоль з їх типами
console.log("age:", age, typeof age);
console.log("name:", name, typeof name);
console.log("isStudent:", isStudent, typeof isStudent);
console.log("nothing:", nothing, typeof nothing);
console.log("notAssigned:", notAssigned, typeof notAssigned);
console.log("------------------");

// 2. Примітиви копіюються за значенням
let n1 = 5;
let n2 = n1; // у n2 записана копія значення n1
n2 += 3;

console.log("n1 =", n1); // 5
console.log("n2 =", n2); // 8
console.log("------------------");

// 3. Об’єкти копіюються за посиланням
const book = { title: "JS Basics", pages: 150 };
const refBook = book;
refBook.pages = 200;

console.log("book.pages =", book.pages); // 200
console.log("------------------");

// 4. Робота з об’єктиами
const person = {
  name: 'Anna Shvets',
  born: 2009,
  birthCity: 'Kyiv',
  position: 'student'
};

person.city = 'Bundoran';  

console.log(person);
console.log("typeof person:", typeof person);
console.log("Array.isArray(person):", Array.isArray(person));
console.log("-----------------------");



