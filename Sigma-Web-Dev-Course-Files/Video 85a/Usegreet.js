// useGreet.js
// require() here gives us back exactly what greet.js exported —
// which is just the function itself, not an object holding it.

const g = require('./Greet.js');

console.log(g.greet("Harry"));
console.log(g.gm("Rohan"));
console.log(g.gn("Aditya"));

