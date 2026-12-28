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
// console.log(`half of 100 is ${100 / 2}`)

// console.log(typeof 4.5)
// console.log(-(12 - 2))
// console.log(-8)
// console.log("Z" < "a") // -> true
// console.log("Garnet" != "Ruby") // → true 
// console.log("Pearl" == "Amethyst") // → false
// console.log(NaN == NaN) // → false
// console.log(3 > 2) // -> true
// console.log(3 < 2) // -> false
// console.log("Edward" < "Zelda") // -> true
// console.log(true && false) // -> false
// console.log(true && true) // -> true
// console.log(false || true) // -> true
// console.log(true || true) // -> true
// console.log(false || false) // -> false
// console.log(1 + 1 == 2 && 10 * 10 > 50) // -> true
// console.log(true ? 1 : 2) // -> 1
// console.log(false ? 1 : 2) // -> 2
// console.log(null == null) // -> true
// console.log(undefined == null) // -> true
// console.log(undefined == undefined) // -> true
// console.log(Number(null)) // -> 0
// console.log(Number(undefined)) // -> NaN
// console.log(Number(NaN)) // -> NaN
// console.log(Boolean(null)) // -> false
// console.log(Boolean(undefined)) // -> false
// console.log(Boolean(NaN)) // -> false
// console.log(8 * null) // -> 0
// console.log("5" - 1) // -> 4
// console.log("5" + 1) // -> "51"
// console.log("fifty" * 2) // -> NaN
// console.log(false == 0) // -> true
// console.log(1 + "5") // -> "15"
// console.log(null == undefined); // → true 
// console.log(null == 0); // → false
// console.log(null == null) // -> true
// console.log(undefined == undefined) // -> true
// console.log(false == "") // -> true
// console.log(false == 0) // -> true
// console.log(false === 0) // -> false
// console.log("" === false) // -> false
// console.log(null || "user") // -> "user"
// console.log("Agnes" || "user") // -> "Agnes"
// console.log(0 || 100) // -> 100
// console.log(0 ?? 100) // -> 0
// console.log(null ?? 100) // -> 100
// console.log(undefined ?? 100) // -> 100
// console.log(null ?? undefined) // -> undefined
// console.log(0 && 100) // -> 0
// console.log(100 && 200) // -> 200
// console.log(false && true) // -> false
// console.log(true && false) // -> false
// console.log(undefined && null) // -> undefined
// console.log(null && undefined) // -> null
// console.log(null && true) // -> null
// console.log(true && null) // -> null
// let caught = 5 * 5;
// let ten = 10;
// console.log(ten * ten); // -> 100
// let x;
// console.log(x); // -> undefined
// let one = 1, two = 2, x;
// console.log(one + two); // -> 3
// console.log(x); // -> undefined
// console.log(Math.max(2, 4, 5, 9)); // -> 9
// console.log(Math.min(2, 1, 4, 8) + 100); // -> 101
