function findUnique(numbers) {
  let getNumber = numbers.reduce((acc, num) => acc ^ num , 0);
  
  return getNumber
}
​
console.log(findUnique([ 84, 84 ]));
​
​
​
​
​
​
​
​
​
​
// function findUnique(numbers) {
//     // Return the unique number
// //   if (numbers.length === 1 && String(numbers[0]).length > 1) {
// //     numbers = String(numbers[0]).split('').map(Number);
// //   }
  
//   for (const num of numbers) {
//     let filtered = numbers.filter((nombre) => num === nombre);
//     if (filtered.length === 1) {
//       return num;
//       break;
//     } else {
//       return; 
//     }
//   }
  
// }
// console.log(findUnique([ 84, 84 ]));
​
​
​