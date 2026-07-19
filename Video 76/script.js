// function getData() {
//     // Simulate getting data from a server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 1000);
//     })
// }

async function getData() {
    let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    let data = await x.json()
    return data;
    
}

async function main() {
    console.log('hi');
    console.log('hlo');
    console.log('hehe');
    let data = await getData()
    console.log(data);
    console.log('hi2');
    console.log('hee3');
}

main()



// getData().then((v) => { 
//     console.log(v)

//     console.log("process data")

//     console.log("task 2")
// })

getData()

// settle means resolve or reject
// resolve means promise has settled successfully
// reject means promise has not settled successfully

// async function getData() {
//     // Simulate getting data from a server
//     // let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')

//     let x = await fetch('https://jsonplaceholder.typicode.com/posts', {
//                 method: 'POST',
//                 body: JSON.stringify({
//                     title: 'foo',
//                     body: 'bar',
//                     userId: 1,
//                 }),
//                 headers: {
//                     'Content-type': 'application/json; charset=UTF-8',
//                 },
//             })
//     let data = await x.json()
//     return data
// }

// async function main(){
//     console.log("Loading modules")

//     console.log("Do something else")

//     console.log("Load data")

//     let data = await getData()

//     console.log(data)

//     console.log("process data")

//     console.log("task 2")

// }

// main()


