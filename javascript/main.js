"use strict";
// const lufthansa = {
//   airline: "Lufthansa",
//   iataCode: "LH",
//   bookings: [],
//   book(flightNum, name) {
//     console.log(
//       `${name} booked a seat on ${this.airline} flight ${this.iataCode}${flightNum}`,
//     );

//     this.bookings.push({ flight: `${this.iataCode}${flightNum}`, name });
//   },
// };

// const eurowings = {
//   name: "Eurowings",
//   iataCode: "EW",
//   bookings: [],
// };

// lufthansa.book(239, "ziad ahmed");
// lufthansa.book(430, "john doe");

// const book = lufthansa.book;

// book.call(lufthansa, 240, "ziad ahmed");

// console.log(lufthansa);

// const user = {
//   name: null,
//   age: null,
//   set(name, age) {
//     this.name = name;
//     this.age = age;
//   },
//   print() {
//     console.log(this.name, this.age);
//   },
// };

// const student = {
//   name: null,
//   age: null,
// };

// const set = user.set;
// const print = user.print;

// user.printAge = function () {
//   console.log(this.age);
// };

// user.set("ziad", 24);

// console.log(user.printAge());

const calculator = {
  factor: 2,
  multiply(numbers) {
    return numbers.map(function (num) {
      // هنا this مش شايفة calculator!
      return num * this.factor; // Error: Cannot read property 'factor' of undefined
    });
  },
};

let arr = [1, 2, 3];
calculator.multiply(arr);
