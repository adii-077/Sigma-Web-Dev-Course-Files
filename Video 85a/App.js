// app.js
// This file BORROWS tools from math.js using require()

const m = require('./Math.js');
// math is now an object: { add, sub, multiply, divide }

console.log(m.add(2, 3));       // 5
console.log(m.sub(5, 2));       // 3
console.log(m.multiply(4, 3));  // 12
console.log(m.divide(10, 2));   // 5

// Try uncommenting the next line and running this file.
// It will throw an error, because secretMessage was never exported.
// console.log(m.secretMessage); .