// function get(arr) {
//     return arr.forEach((elements, index, array) => {
//         console.log(elements, index, array)
//     })
// }
// console.log(get([1, 2, 3, 4, 5]));

// function get(arr) {
//     let rrres = []
//      arr.forEach((elements, index, array) => {
//         if( array.indexOf(elements) == index)
//             rrres.push(elements)
//     })
//     return rrres
// }
// console.log(get([1, 2, 3, 2, 4, 5, 3]));

// function get(arr) {
//     return arr.map((elem) => {
//         return elem % 2 == 0 ? elem + 2 + 2 + 2 : elem * 2
//     })
// }
// console.log(get([1, 2, 3, 4, 5]));


// function get(arr) {
//     return arr.filter((elem) => {
//         return elem - 3
//     })
// }
// console.log(get([1, 2, 3, 4, 5]));

// function get(arr) {
//     return arr.find((elem) => {
//         // return elem % 2 == 0
//         return elem > 3
//     })
// }
// console.log(get([1, 2, 3, 4, 5]));

// function get(arr) {
//     return arr.sort((a, b) => {
//         return a - b
//     })
// }
// console.log(get([1, 5, 2, 3, 6, 8, 9, 4, 7, 10]));


// function get(arr) {
//     return arr.toSorted((a, b) => {
//         return a - b
//     })
// }
// console.log(get([1, 5, 2, 3, 6, 8, 9, 4, 7, 10]));

// function get(arr) {
//     return arr.reduce((a, b) => {
//         return a + b
//     }, 0)
// }
// console.log(get([1, 2, 3, 4, 5]));

// function get(arr) {
//     return arr.some((a) => {
//         return a % 2 == 0
//     })
// }
// console.log(get([1, 2, 3, 4, 5]));

// function get(arr) {
//     return arr.every((a) => {
//         return a % 2 == 0
//     })
// }
// console.log(get([2, 4, 6]));
// console.log(get([1, 2, 3, 4, 5]));

/////////////////////////

// task 1
// function mergeArrays(...arrays) {
//   return arrays.flat();
// }
// console.log(mergeArrays([1, 2], [3, 4, 5]));

// task 2
// function get(arr, elem) {
//     for(let i = 0; i < arr.length; i++){
//         if(arr[i] == elem){
//             return i
//         }   
//     } 
//     return -1
// }
// console.log(get([1, 2, 3], 0));

// task 3
// function get(arr) {
//     let rrres = []
//      arr.forEach((elements, index, array) => {
//         if( array.indexOf(elements) == index)
//             rrres.push(elements)
//     })
//     return rrres
// }
// console.log(get([1, 2, 2, 3, 4, 4]));

// task 4
// function get(array) {
//   let result = [];
//   for (let i = 0; i < array.length; i++) {
//     if (array[i] >= 0) {
//       result.push(array[i]);
//     }
//   }
//   return result;
// }

// console.log(get([-1, 2, -3, 4, -5]));

// task 5
// function get(a) {
//   let sum = 0
//   for(let i = 0; i < a.length; i++){
//     sum += a[i]
//   }
//   return sum / a.length
// }
// console.log(get([2, 4, 6, 8, 10]));

// task 6
// function get(a) {
//   if(a.reverse() == a){
//     return true
//   }
//   return folse 
// }
// console.log(get([1, 2, 3, 3, 2, 1]));


// task 7
// function get(a, b, c) {
//   let res = []
//   for( let i = 0; i < c.length; i++){
//     let ma = c[i]
//     if( ma > a && ma < b){
//       res.push(ma)
//     }
//   }
//   return res
// }
// console.log(get(3, 8, [1, 5, 95, 0, 4, 7]));


// task 8
// function get(arr) {
//   let sum = 0
//   for(let i = 0; i < arr.length; i++){
//     sum += arr[i]
//   }
//   return sum
// }
// console.log(get([1, 2, 3, 4, 5]));


// task 9
// function get(a) {
//   let b = []
//   for(let i = 0; i < a.length; i++){
//    let c = typeof a[i]
//   if(!b.includes(c)){
//     b.push(c)
//   }
// }
//  return b 
// }
// console.log(get([1, 2,"null", []]));


// task 10
// function get(arr) {
//   let a = []

//   for(let i = 0; i < arr.length; i++){
//     a.push(arr[i].length)
//   }
//   return a
// }
// console.log(get(["hello","world"]));


// task 11
// function get(arr) {
//   let a = arr[0]
//   let b = arr[1]

//   let kvad = Math.sqrt(a)
//   let kub = Math.cbrt(b)

//   if( kvad == kub){
//     return true
//   }
//   return fols
// }
// console.log(get([4, 8]));


// task 12
// function get(arr) {
//   let a = []
//   for( let i = 0; i < arr.length; i++){
//     a.push(arr[i] * -1)
//   }
//   return a 
// }
// console.log(get([1, 2, 3, -4, 5]));
// console.log(get([-1, -2, 3, -4, -5]));

// task 13
// function get(arr) {
//   let a = []

//   for(let i = 0; i < arr.length; i++){
//     a.push(arr[i] * 2)
//   }
//   return a
// }
// console.log(get([2, 4, 8]));


// task 15
// function get(arr) {
//   let a = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (typeof arr[i] == "number") {
//       a.push(arr[i]);
//     }
//   }
//   return a;
// }

// console.log(get([1, 2, 3, "a", "b", 4]));
