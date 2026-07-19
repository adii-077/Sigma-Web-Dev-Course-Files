// math.js
// This file is a MODULE. Whatever we don't put in module.exports
// stays completely private to this file.

function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

// This variable is NOT exported, so app.js will never be able to see it.
const secretMessage = "You can't see me from app.js!";

// Only these four functions get handed out to whoever requires this file.
module.exports = {add,sub,multiply,divide};




