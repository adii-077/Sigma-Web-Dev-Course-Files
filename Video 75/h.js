// function sayHi() {
//     console.log("Hi!");
// }

// function doIt(hehe) {
//     console.log("About to run it");
//     hehe();
// }

// doIt(sayHi);

// const p = new Promise((resolve, reject) => {
//     resolve("Hi!");
// });

// p.then((value) => {
//     console.log(value);
// });

// function checkNumber(num) {
//     return new Promise((yay, nooo) => {
//         if (num % 2 == 0) {
//             yay("Even number");
//         } else {
//             nooo("Odd number");
//         }
//     });
// }

// checkNumber(7)
//     .then((wow) => {
//         console.log(wow);
//     })
//     .catch((wow) => {
//         console.log(wow);
//     });

const num = 7

const p = new Promise((yes, no) => {
    if (num % 2 == 0) {
        yes("Even")
    } else {
        no("Odd")
    }
})

p.then((res) => {
    console.log(res)
})
.catch((res) => {
    console.log(res)
})