// 1: Create a variable called carName, assign the value Volvo to it.

// .........Link 1 all answer.........


// Just variable name and value declear....

let carName = "Volvo";

// 2: declare three  variables  complite variable name and value........

let firstName = "John";  
let lastName = "Deo";
let age = 35 ; 


// 3. Use the correct assignment operator that will result in x being 50 (same as x = x * y).

let x = 10;
let y = 5;
x *= y; // x = 50

// 4. Use comments to describe the correct data type of the following variables

let length = 16; // number
let lName = "Johnson"; // string

const obj = {
    firstName: "John",  
    lastName: "Doe"
};    // object


// 5. Execute the function named myFunction



    function myFunction() {
alert("Hello World!");
}

myFunction(); // function call

// 6. Create an object person with name=John, age=50. Then access the object to alert("John is 50").

const person = {
    name: "John",
    age: 50
};

alert(person.name + " is " + person.age);



// 7. The <button> element should do something when someone clicks on it.

function btnClick() {
    alert("Button Clicked!");
}




// 8. Array Related Question

const cars = ["Volvo", "Jeep", "Mercedes"];
alert(cars.length); // number of items in array

const Brand = ["Volvo", "Jeep", "Mercedes"];
Brand[0] = "Ford"; // change first item


// 9. Math Related Problems

let randomNum = Math.random(); // random number
let largest = Math.max(10, 20); // largest of 10 & 20
let squareRoot = Math.sqrt(9); // square root of 9


// 10. Comparison operator related problems

let a = 10;
let b = 5;
alert(a > b); // true

let ageCheck = 17;
ageCheck < 18 ? alert("Too young") : alert("Old enough");