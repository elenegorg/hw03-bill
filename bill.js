// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = (bill - leftover) / friends;
console.log(share);
console.log(leftover);
if (friends % 2 === 0) {
    console.log("The number of friends is even.");
} else {
    console.log("The number of friends is odd.");
}
if (wallet >= share && bill > 0) {
    console.log("You have enough money to pay your share.");
} else if (wallet < share && bill > 0) {
    console.log("You do not have enough money to pay your share.");
}
console.log(Number("ten"));
// This will return NaN because "ten" is not a valid number.