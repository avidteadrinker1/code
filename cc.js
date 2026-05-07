cl = console.log;
let games = [];

let gamesToPlay = 100;
let uniqueCards = 100;
let buyPack = function () {
  return Math.ceil(Math.random() * uniqueCards);
};
for (let game = 0; game < gamesToPlay; game++) {}
let purchases = 0;
let myCollection = new Set();
while (myCollection.size < uniqueCards) {
  purchases++;
  let newCard = buyPack();
  myCollection.add(buyPack());
}
games.push(purchases);
cl(purchases);
