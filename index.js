// function vaqtniKut(vaqt) {
//   return setTimeout(() => {
     
//     }, vaqt);
// }

// async function ishniBajar() {
//   console.log("1: Boshlanmoqda...");
//   await vaqtniKut(2000); 
//   console.log("2: Tugadi!");
// }

// ishniBajar();

// async function xatoKod() {
//   return setTimeout(() => {
//     console.log("2: Tugadi!"); 
//   }, 2000);
// }

// console.log(xatoKod());

// function customSetTimeout(callback, delay) {
//   const start = Date.now();
//   while (Date.now() - start < delay) {
//     // kutamiz...
//   }
//   callback(); 
// }

// customSetTimeout(() => {
//   console.log("2 - Kechikkan kod");
// }, 2000);

// function customSetTimeout(callback, delay) {
//   Promise.resolve().then(() => {
//     setTimeout(callback, delay);
//   });
// }

// customSetTimeout(() => {
//   console.log("2 - Kechikkan kod");
// }, 2000);

// console.log("3");

// function myAsyncFunction(callback) {
//   const start = Date.now();

//   function check() {
//     if (Date.now() - start >= 1000) {
//       callback("Kechikkan javob");
//     } else {
//       requestAnimationFrame(check); 
//     }
//   }

//   requestAnimationFrame(check);
// }

// myAsyncFunction((msg) => {
//   console.log(msg);
// });

// console.log("Bu oldin chiqadi");

// let str = ""

// let obj = new Object("salom", true)

// console.log(obj);

// let person = new Object();
// person.name = "John";
// person.age = 30;
// person.greet = function() {
//     console.log("Hello!");
// };

// console.log(person.name);

// let result = Array.from({length: 6}, () => Math.ceil(Math.random() * 9)).join("")

// console.log(+result);

// let filledArray = new Array(5).fill(0); 

// console.log(filledArray);

// let str = String.fromCharCode(72, 101, 108, 108, 111);
// console.log(str);

// let maxValue = Number.MAX_VALUE; 
// let minValue = Number.MIN_VALUE; 

// console.log(minValue);

console.log("new code");
