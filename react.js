//variables
//let,const,var

//var
var n = 5;
console.log(n);

var n = 20; // reassigning is allowed
console.log(n);

//let
let y = 10;
n = 20; // Value can be updated
// let y = 15; //can not redeclare
console.log(y);

//const
const t = 100;
// n = 200; This will throw an error
console.log(t);

//premitive datatypes
//string
let name = "Nalweyiso Patience";
//number
//let age = 25;
//boolean
let isStudent = true;
//undefined
let address;
//null
let phoneNumber = null;


// name is a parameter, Nalweyiso Patience is an argument .  
function greet(name){
    console.log("hello"  + name);
}
greet("Nalweyiso Patience");

//Default Parameters
function greet(name = "Guest") {
  console.log("Hello, " + name);
}

greet();
greet("Aman");

//return function
function add(a,b){
    return a + b;
}
let result = add(5, 10);
console.log(result);


 //Types of functions
// Named function
function greet(){
    return "Hello!";
}
console.log(greet());

// Anonymous function
const talk = function(){
    return "hi there!";
};
console.log(talk());

//function expression
const subtract = function(x, y){
    return x - y;
};
console.log(subtract(5, 3));

//Arrow Function
const square = n => n * n;
console.log(square(4));

//Immediately Invoked Function Expression
(function () {
    console.log("This runs immediately!");
})();

//Callback Functions
function num(n, callback) {
    return callback(n);
}

const double = (n) => n * 2;

console.log(num(5, double));

//Constructor Function
function Person(name, age) {
  this.name = name;
  this.age = age;
}

const user = new Person("Neha", 22);
console.log(user.name);

//Async Function
async function fetchData() {
  return "Data fetched!";
}
fetchData().then(console.log);

//Generator Function
function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = numbers();
console.log(gen.next().value); 
console.log(gen.next().value);

//Recursive Function
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}
console.log(factorial(5));

// Higher-Order Function
function multiplyBy(factor) {
  return function(num) {
    return num * factor;
  };
}

const tripple = multiplyBy(3);
console.log(tripple(5));

//Nested Functions
function outerFun(u) {
    function innerFun(t) {
        return u + t;
    }
    return innerFun;
}

const addTen = outerFun(10);
console.log(addTen(5));

//Pure Functions
function pureAdd(o, q) {
    return o + q;
}

console.log(pureAdd(2, 3));

//Rest Parameter Function
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));


//conditional statements

let x = 24;

if (x % 2 === 0) {
    console.log("Even");
}

if (x % 2 !== 0) {
    console.log("Odd");
};

//if-else Statement
let age = 18;

if (age >= 18) {
    console.log("Adult")
} else {
    console.log("Not an Adult")
};

// Using Switch Statement

const marks = 85;

let Branch;

switch (true) {
    case marks >= 90:
        Branch = "Computer science engineering";
        break;
    case marks >= 80:
        Branch = "Mechanical engineering";
        break;
    case marks >= 70:
        Branch = "Chemical engineering";
        break;
    case marks >= 60:
        Branch = "Electronics and communication";
        break;
    case marks >= 50:
        Branch = "Civil engineering";
        break;
    default:
        Branch = "Bio technology";
        break;
}

console.log(`Student Branch name is : ${Branch}`);

//Using Ternary Operator
let stage = 1;

const voteResult =
    (stage >= 18) ? "You are eligible to vote."
        : "You are not eligible to vote.";

console.log(voteResult);

//Nested if...else
    let weather = "sunny";
let temp = 25;

if (weather === "sunny") {
    if (temp > 30) {
        console.log("It's a hot day!");
    } else if (temp > 20) {
        console.log("It's a warm day.");
    } else {
        console.log("It's a bit cool today.");
    }
} else if (weather === "rainy") {
    console.log("Don't forget your umbrella!");
} else {
    console.log("Check the weather forecast!");
};

//loops
for (let i = 1; i <= 3; i++) {
    console.log("Count:", i);
}

//for in loop
const person = { name: "Alice", age: 22, city: "Delhi" };

for (let key in person) {
  console.log(key, ":", person[key]);
}
// For each loop
const number = [10, 20, 30];

number.forEach(function(num) {
  console.log(num);
});

//while Loop
let i = 0;
while (i < 3) {
    console.log("Number:", i);
    i++;
}
// do-while Loop
let z = 0;
do {
    console.log("Iteration:", z);
    z++;
} while (z < 3);

//OBJECTS
// Creation Using Object Literal
let obj = {
    name: "Sourav",
    age: 23,
    job: "Developer"
};
console.log(obj);
//Creation Using new Object() Constructor
let obje = new Object();
obje.name= "Sourav",
obje.age= 23,
obje.job= "Developer"

console.log(obje);
//Accessing Object Properties
let objec = { name: "Sourav", age: 23 };

// Using Dot Notation
console.log(objec.name);

// Using Bracket Notation
console.log(objec["age"]);

//Modifying Object Properties
let object = { name: "Sourav", age: 22 };
console.log(object);

object.age = 23;
console.log(object);
// 1. Adding Properties to an Object
// Create a car object and dynamically add a new property
let car = { model: "Tesla" };
car.color = "Red";  // Adding a new property

console.log(car);


// 2. Removing Properties from an Object
// Create a car object and remove one of its properties
let vehicle = { model: "Tesla", color: "Red" };
delete vehicle.color;  // Removing the 'color' property

console.log(vehicle);


// 3. Checking if a Property Exists
// Use 'in' and 'hasOwnProperty()' to verify properties
let automobile = { model: "Tesla" };

console.log("color" in automobile); // false (property does not exist)
console.log(automobile.hasOwnProperty("model")); // true (property exists)


// 4. Iterating Through Object Properties
// Loop through all properties in a user object
let username = { name: "Sourav", age: 23 };

for (let key in user) {
    console.log(key + ": " + user[key]); // Access key and its value
}


// 5. Merging Objects
// Combine two objects into one
let personInfo = { name: "Sourav" };
let additionalInfo = { age: 23 };

let combinedProfile = { ...personInfo, ...additionalInfo }; // Using spread syntax
console.log(combinedProfile);


// 6. Object Length
// Count the number of properties in an object
let profile = { name: "Sourav", age: 23 };

console.log(Object.keys(profile).length); // Returns number of keys


// 7. Recognizing a JavaScript Object
// Check if a variable is an object and not null
let data = { name: "Sourav" };

console.log(typeof data === "object" && data !== null); // true


// 8. Creating Objects: Literal vs Constructor

// Using object literal (recommended and most common)
const student = { key: "value" };

// Using Object constructor
const studentRecord = new Object();
studentRecord.key = "value";

console.log(student);
console.log(studentRecord);


//Creating a Simple Class
class lady{
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    g() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
let p1 = new lady("Patience", 20);
p1.g();


//Constructor to Initialize Objects
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    d() {
        console.log(`${this.year} ${this.make} ${this.model}`);
    }
}
let my = new Car("Toyota", "Corolla", 2021);
my.d();

//Inheritance
class Vehicle {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    di() {
        console.log(`${this.year} ${this.make} ${this.model}`);
    }
}
class ElectricCar extends Vehicle {
    constructor(make, model, year, batteryLife) {
        super(make, model, year);
        this.batteryLife = batteryLife;
    }
    d() {
        console.log(`Battery life: ${this.batteryLife} hours`);
    }
}
let tesla = new ElectricCar("Tesla", "Model S", 2022, 24);
tesla.di()
tesla.d();

//Creating Multiple Objects from a Class
class taxi{
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    d() {
        console.log(`${this.year} ${this.make} ${this.model}`);
    }
}
let c1 = new Car("Toyota", "Corolla", 2021);
let c2 = new Car("Honda", "Civic", 2020);
c1.d();
c2.d();