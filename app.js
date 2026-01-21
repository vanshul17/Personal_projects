// StAuth10244: I Vanshul Vanshul, 000924316 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

function Card({ value, suit, picked, onClick }) {
  // 🔹 Set color: red for hearts & diamonds, black for others
  const color = suit === '♥' || suit === '♦' ? 'red' : 'black';

  return (
    <div
      className={`card ${picked ? 'picked' : ''}`}
      onClick={onClick}
      style={{ color: color }}
    >
      {value}{suit}
    </div>
  );
}

function App() {
  const suits = ['♠', '♥', '♣', '♦'];
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

  // 🔹 States
  const [deck, setDeck] = React.useState(generateDeck());
  const [hand, setHand] = React.useState([]);
  const [tossed, setTossed] = React.useState([]); // <-- NEW: tossed cards list
  const [pickedIndex, setPickedIndex] = React.useState(null);

  // 🔹 Generate a new full deck of 52 cards
  function generateDeck() {
    const cards = [];
    for (let suit of suits) {
      for (let value of values) {
        cards.push({ suit, value });
      }
    }
    return cards;
  }

  // 🔹 Draw one card by clicking deck
  function drawCard() {
    if (deck.length === 0) return;
    const randomIndex = Math.floor(Math.random() * deck.length);
    const card = deck[randomIndex];
    setHand([...hand, card]);
    setDeck(deck.filter((_, i) => i !== randomIndex));
  }

  // 🔹 Deal 5 or 7 cards
  function dealCards(num) {
    const fullDeck = [...deck, ...hand];
    const shuffled = [...fullDeck].sort(() => Math.random() - 0.5);

    if (shuffled.length < num) {
      alert("Not enough cards remaining!");
      return;
    }

    const newHand = shuffled.slice(0, num);
    const remainingDeck = shuffled.slice(num);
    setHand(newHand);
    setDeck(remainingDeck);
    setPickedIndex(null);
  }

  // 🔹 Reset game
  function resetGame() {
    setDeck(generateDeck());
    setHand([]);
    setTossed([]); // clear tossed pile too
    setPickedIndex(null);
  }

  // 🔹 Pick and Swap logic
  function handleCardClick(index) {
    if (pickedIndex === null) {
      setPickedIndex(index);
    } else if (pickedIndex === index) {
      setPickedIndex(null);
    } else {
      const newHand = [...hand];
      [newHand[pickedIndex], newHand[index]] = [newHand[index], newHand[pickedIndex]];
      setHand(newHand);
      setPickedIndex(null);
    }
  }

  // 🔹 Toss selected card (move to tossed pile)
  function tossCard() {
    if (pickedIndex === null) return;
    const tossedCard = hand[pickedIndex];
    const newHand = hand.filter((_, i) => i !== pickedIndex);
    setHand(newHand);
    setTossed([...tossed, tossedCard]); // add to tossed list
    setPickedIndex(null);
  }

  // 🔹 Regroup (shuffle current hand)
  function regroup() {
    const shuffled = [...hand].sort(() => Math.random() - 0.5);
    setHand(shuffled);
    setPickedIndex(null);
  }

  // 🔹 Wildcard (adds random card — may duplicate)
  function wildcard() {
    const randomSuit = suits[Math.floor(Math.random() * suits.length)];
    const randomValue = values[Math.floor(Math.random() * values.length)];
    const newCard = { suit: randomSuit, value: randomValue };
    setHand([...hand, newCard]);
  }

  return (
    <div>
      <h1>Deck of Cards 🃏</h1>
      <div className="deck" onClick={drawCard}>
        {deck.length > 0 ? "Deck" : "No cards remaining"}
      </div>

      <div>
        <button onClick={() => dealCards(5)}>Deal 5</button>
        <button onClick={() => dealCards(7)}>Deal 7</button>
        <button onClick={resetGame}>Reset</button>
        <button onClick={tossCard}>Toss</button>
        <button onClick={wildcard}>Wildcard</button>
        <button onClick={regroup}>Regroup</button>
      </div>

      <div>
        <p>Cards remaining: {deck.length}</p>
      </div>

      {/* Current hand display */}
      <div>
        {hand.map((card, index) => (
          <Card
            key={index}
            value={card.value}
            suit={card.suit}
            picked={pickedIndex === index}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </div>

      {/* Tossed cards display */}
      {tossed.length > 0 && (
        <div>
          <h2 style={{ marginTop: "25px", fontSize: "1.5rem" }}>Tossed Cards 🗑️</h2>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
            {tossed.map((card, i) => (
              <Card key={i} value={card.value} suit={card.suit} picked={false} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
