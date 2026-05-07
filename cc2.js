cl = console.log;
let games = [];

let gamesToPlay = 100000;
let uniqueCards = 1000;
let buyPack = function () {
  return Math.ceil(Math.random() * uniqueCards);
};
for (let game = 0; game < gamesToPlay; game++) {
  let purchases = 0;
  let myCollection = new Set();
  while (myCollection.size < uniqueCards) {
    purchases++;
    let newCard = buyPack();
    myCollection.add(buyPack());
  }
  games.push(purchases);
  cl(purchases);
}
let average = games.reduce((a, v) => a + v, 0) / gamesToPlay;
cl(average);
let min = games.reduce((a, v) => (v < a ? v : a), Infinity);
let max = games.reduce((a, v) => (v > a ? v : a), -Infinity);

cl("Min:", min);
cl("Max:", max);
