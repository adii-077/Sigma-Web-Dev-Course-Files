// console.log('This is Promises');

let prom1 = new Promise((resolve, reject) => {
    // let a = Math.random();
    let a = 5;
    if (a < 0.5) {
        reject("No")
    } else {
        setTimeout(() => {
            console.log("Yes")
            resolve("Harry")
        }, 1000);
    }
})

prom1.then((res) => {
    console.log(res)
})
.catch((res) => {
    console.log("hhe")
    console.log(res)
})
// let prom2 = new Promise((resolve, reject) => {
//     let a = Math.random();
//     if (a < 0.5) {
//         reject("No random number was not supporting you 2")
//     }
//     else {
//         setTimeout(() => {
//             console.log("Yes I am done 2")
//             resolve("Harry 2")
//         }, 1000);
//     }
// })

 
// let p3 = Promise.race([prom1, prom2])
// p3.then((a)=>{
//     console.log(a)
// }).catch(err=>{
//     console.log(err)
// })

