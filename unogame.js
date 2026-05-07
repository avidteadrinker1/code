const cl = console.log;

// --- 1. START WITH A FULL DECK (No Wilds) ---
function createDeck() {
  const colors = ["Red", "Yellow", "Green", "Blue"];
  const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const actions = ["Skip", "Reverse", "Draw"];
  let deck = [];

  for (let color of colors) {
    for (let num of numbers) {
      deck.push({ color, value: num });
      if (num !== "0") deck.push({ color, value: num });
    }
    for (let action of actions) {
      deck.push({ color, value: action });
      deck.push({ color, value: action });
    }
  }

  return deck.sort(() => Math.random() - 0.5);
}

// --- 2. DEAL RANDOM CARDS ---
function dealHand(deck, n = 7) {
  let hand = [];
  for (let i = 0; i < n; i++) {
    let card = deck.pop();
    if (card) hand.push(card);
  }
  return hand;
}

let gameDeck = createDeck();
let players = [
  { name: "Jonah", hand: dealHand(gameDeck) },
  { name: "Jacob", hand: dealHand(gameDeck) },
];

let discardPile = [gameDeck.pop()];
let currentPlayer = 0;
let turnCount = 0;

cl("--- UNO MATCH START (NO WILDS) ---");

while (true) {
  turnCount++;
  let p = players[currentPlayer];
  let topCard = discardPile[discardPile.length - 1];

  // Logic: Can I play? (Match Color OR Match Value)
  let playableIndex = p.hand.findIndex(
    (c) => c.color === topCard.color || c.value === topCard.value,
  );

  if (playableIndex !== -1) {
    // Play the card
    let playedCard = p.hand.splice(playableIndex, 1)[0];
    discardPile.push(playedCard);
    cl(
      `Turn ${turnCount}: ${p.name} played [${playedCard.color} ${playedCard.value}]. Cards left: ${p.hand.length}`,
    );
  } else {
    // RECYCLE DECK IF EMPTY
    if (gameDeck.length === 0) {
      let top = discardPile.pop();
      gameDeck = discardPile.sort(() => Math.random() - 0.5);
      discardPile = [top];
      cl("--- Deck Refilled ---");
    }

    // DRAW A CARD
    let drawn = gameDeck.pop();

    // Can we play the drawn card?
    if (drawn.color === topCard.color || drawn.value === topCard.value) {
      discardPile.push(drawn);
      cl(
        `Turn ${turnCount}: ${p.name} drew and played [${drawn.color} ${drawn.value}]. Cards left: ${p.hand.length}`,
      );
    } else {
      p.hand.push(drawn);
      cl(
        `Turn ${turnCount}: ${p.name} drew a card. Cards left: ${p.hand.length}`,
      );

      // PITY RULE: If hands get too big (over 12 cards), the player forces a color change
      if (p.hand.length > 12) {
        const newColor = ["Red", "Yellow", "Green", "Blue"][
          Math.floor(Math.random() * 4)
        ];
        discardPile.push({ color: newColor, value: "Color Change" });
        cl(
          `!!! ${p.name} changed the color to ${newColor} to keep the game moving.`,
        );
      }
    }
  }

  // WIN CONDITION
  if (p.hand.length === 0) {
    cl("---------------------------------------");
    cl(`🏆 CONGRATULATIONS ${p.name.toUpperCase()}!`);
    cl(`You won in ${turnCount} turns!`);
    break;
  }

  currentPlayer = (currentPlayer + 1) % players.length;
}
