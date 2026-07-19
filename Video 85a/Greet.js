function greet(name) {
    return `Hello, ${name}!`;
}

function gm(n) {
    return `Good morning, ${n}!`;
}

function gn(n) {
    return `Good night, ${n}!`;
}

// Notice: no curly braces { } here...
// We're exporting the function itself directly, not an object containing it.
module.exports = {
    greet, gm, gn
};


