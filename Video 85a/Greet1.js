function greet(name) {
    return `Hello, ${name}!`;
}

module.exports = greet;

// This file is a module. Whatever we don't put in module.exports stays completely private to this file.