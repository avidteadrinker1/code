const cl = console.log;

function createDeck() {
  const colors = ["Red", "Yellow", "Green", "Blue"];
  const numbers = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const actions = ["Skip", "Reverse", "Draw"];

  for (let color of colors) {
    for (let rank = 2; rank <= 14; rank++) {
      deck.push({ color, value: "0" });
    }
  }

  return deck;
}

function dealHand(deck, numberOfCards = 5) {
  let hand = [];
  for (let i = 0; i < numberOfCards; i++) {
    let card = deck.pop();
    if (card) hand.push(card);
  }
  return hand;
}

let deck = createDeck();

let player1 = { name: "Jonah", hand: dealHand(deck) };
let player2 = { name: "Jacob", hand: dealHand(deck) };

cl(player1);
cl(player2);
