// SIMPLE GAME BY JONAH ZIMMERMAN
const cl = console.log;

// 108 card deck
function createDeck() {
  let colors = ["Red", "Yellow", "Green", "Blue"];
  let numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  let actions = ["Skip", "Reverse", "Draw"];
  let deck = [];

  for (let i = 0; i < colors.length; i++) {
    let color = colors[i];
    for (let j = 0; j < numbers.length; j++) {
      let num = numbers[j];
      deck.push({ color: color, value: num });
      if (num !== "0") {
        deck.push({ color: color, value: num });
      }
    }
    for (let k = 0; k < actions.length; k++) {
      let action = actions[k];
      deck.push({ color: color, value: action });
      deck.push({ color: color, value: action });
    }
  }
  // Shuffle
  return deck.sort(() => Math.random() - 0.5);
}

// deal cards
function dealHand(deck, amount) {
  let hand = [];
  for (let i = 0; i < amount; i++) {
    let c = deck.pop();
    if (c) hand.push(c);
  }
  return hand;
}

// deck refill
function drawCard(deck, discardPile) {
  if (deck.length === 0) {
    let top = discardPile.pop();
    while (discardPile.length > 0) {
      deck.push(discardPile.pop());
    }
    deck.sort(() => Math.random() - 0.5);
    discardPile.push(top);
  }
  return deck.pop();
}

// players
let mainDeck = createDeck();
let players = [
  { name: "Jonah", hand: dealHand(mainDeck, 7) },
  { name: "Jacob", hand: dealHand(mainDeck, 7) },
  { name: "Jared", hand: dealHand(mainDeck, 7) },
];

let discardPile = [mainDeck.pop()];
let turnIndex = 0;
let direction = 1;
let count = 0;

cl("--- UNO START: Jonah vs Jacob vs Jared ---");

// Main game loop
while (true) {
  count++;
  let currentPlayer = players[turnIndex];
  let topCard = discardPile[discardPile.length - 1];

  // Try to find a playable card
  let matchIdx = -1;
  for (let i = 0; i < currentPlayer.hand.length; i++) {
    let card = currentPlayer.hand[i];
    if (card.color === topCard.color || card.value === topCard.value) {
      matchIdx = i;
      break;
    }
  }
  let cardPlayed = null;

  if (matchIdx !== -1) {
    // Play the card
    cardPlayed = currentPlayer.hand.splice(matchIdx, 1)[0];
    discardPile.push(cardPlayed);
    cl(
      "Turn " +
        count +
        ": " +
        currentPlayer.name +
        " played [" +
        cardPlayed.color +
        " " +
        cardPlayed.value +
        "]. Cards left: " +
        currentPlayer.hand.length,
    );
  } else {
    // Draw a card if no match
    let drawn = drawCard(mainDeck, discardPile);
    if (
      drawn &&
      (drawn.color === topCard.color || drawn.value === topCard.value)
    ) {
      cardPlayed = drawn;
      discardPile.push(drawn);
      cl(
        "Turn " +
          count +
          ": " +
          currentPlayer.name +
          " drew and played [" +
          drawn.color +
          " " +
          drawn.value +
          "]. Cards left: " +
          currentPlayer.hand.length,
      );
    } else if (drawn) {
      currentPlayer.hand.push(drawn);
      cl(
        "Turn " +
          count +
          ": " +
          currentPlayer.name +
          " drew a card. Cards left: " +
          currentPlayer.hand.length,
      );

      // Stop the game from going forever if no one can match
      if (currentPlayer.hand.length > 12) {
        let colors = ["Red", "Yellow", "Green", "Blue"];
        let randomColor = colors[Math.floor(Math.random() * 4)];
        discardPile.push({ color: randomColor, value: "Color Change" });
        cl(
          "!!! " + currentPlayer.name + " changed the color to " + randomColor,
        );
      }
    }
  }

  // Check if someone won
  if (currentPlayer.hand.length === 0) {
    cl("---------------------------------------");
    cl("🏆 " + currentPlayer.name.toUpperCase() + " IS THE WINNER!");
    cl("Game finished in " + count + " turns.");
    break;
  }

  let skipNext = false;

  // Card effects
  if (cardPlayed) {
    if (cardPlayed.value === "Skip") {
      skipNext = true;
    } else if (cardPlayed.value === "Reverse") {
      direction = direction * -1;
    } else if (cardPlayed.value === "Draw") {
      let victimIdx = (turnIndex + direction + players.length) % players.length;
      let d1 = drawCard(mainDeck, discardPile);
      let d2 = drawCard(mainDeck, discardPile);
      if (d1) players[victimIdx].hand.push(d1);
      if (d2) players[victimIdx].hand.push(d2);
      cl(">>> " + players[victimIdx].name + " had to draw 2 cards!");
      skipNext = true;
    }
  }

  // next turn
  turnIndex = (turnIndex + direction + players.length) % players.length;

  // skip
  if (skipNext) {
    turnIndex = (turnIndex + direction + players.length) % players.length;
  }

  // Turn limit just in case!!!
  if (count > 1000) {
    cl("Game reached turn limit.");
    break;
  }
}
