// bill.js - split the bill between friends for third task
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log(`4 friends share: ${share}`);
console.log("4 friends leftover:", leftover);

//calculated share when it's 3 friends below
const friends3 =3
const leftover3 = bill % friends3;
const share3Friends = (bill - leftover3) / friends3;

console.log(`3 friends share: ${share3Friends}`);
console.log("3 friends leftover:", leftover3);

const friendsRemainder = friends % 2;
const isEven = friendsRemainder === 0;
console.log(20 <= wallet && wallet >= share);
console.log(25>= share || 90>= bill);
//Number("ten") returns NaN because "ten" is text that cannot be converted into a number.
console.log (Number("ten"));