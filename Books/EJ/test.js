// let total = 0, count = 1;
// while (count <= 10) {
//     total += count;
//     count++;
// }
// console.log(total) // -> 55

// function range(start, stop, step) {
//     if (step == null) step = 1
//     let arr = [];
//     if (step > 0) {
//         for (let i = start; i <= stop; i += step)
//             arr.push(i)
//     } else {
//         for (let i = start; i >= stop; i += step)
//           arr.push(i)
//     }
//     return arr;
// }

// function sum(arr) {
//     let total = 0, i = 0;
//     for (i = 0; i < arr.length; i++)
//         total += arr[i];
//     return total;
// }

// console.log(sum(range(1, 10))) // -> 55

// function factorial(n) {
//     if (n == 0) return 1;
//     return n * factorial(n - 1); 
// }

// console.log(factorial(8)) // -> 40320