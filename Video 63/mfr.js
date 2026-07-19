let arr = [2, 13, 5 ,7, 11];
// let newArr = []
// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element**2)
// }
// console.log(newArr)

// let newArr = arr.map(value=>{
//     return value**2
// })
// console.log(newArr)

// console.log(arr.filter(e=>{ 
//     if(e>7){
//         return true
//     } else {
//         return false
//     }
// }))

// let arr2 = [1,2,3,4,5,6]

// const red = (a, b)=>{
//     return a+b
// }

// console.log(arr2.reduce(red))

let arr2 = [1,2,3,4,5,6]

console.log(arr2.reduce( (a,b) => {
    return a*b
}))