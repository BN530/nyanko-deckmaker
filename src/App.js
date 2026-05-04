import { useState } from "react";

const cats = [
  { id: 1, name: "고양이", cost: 75 },
  { id: 2, name: "탱크 고양이", cost: 150 },
  { id: 3, name: "용사 고양이", cost: 300 },
  { id: 4, name: "드래곤 고양이", cost: 1200 },
  { id: 5, name: "섬 고양이", cost: 900 }
];

export default function App() {
  const [deck, setDeck] = useState([]);

  const addToDeck = (cat) => {
    if (deck.length >= 10) {
      alert("덱은 10마리까지 가능합니다!");
      return;
    }
    setDeck([...deck, cat]);
  };

  const removeFromDeck = (index) => {
    const newDeck = [...deck];
    newDeck.splice(index, 1);
    setDeck(newDeck);
  };

  const totalCost = deck.reduce((sum, cat) => sum + cat.cost, 0);

  return (
    <div style={{ padding: 20 }}>
      <h1>냥코 덱 메이커</h1>

      <h2>캐릭터 목록</h2>
      <div>
        {cats.map((cat) => (
          <button
            key={cat.id}
            onClick={() => addToDeck(cat)}
            style={{ margin: "5px" }}
          >
            {cat.name} (코스트 {cat.cost})
          </button>
        ))}
      </div>

      <h2>내 덱 ({deck.length}/10)</h2>
      <p>총 코스트: {totalCost}</p>

      <ul>
        {deck.map((cat, index) => (
          <li key={index}>
            {cat.name}
            <button onClick={() => removeFromDeck(index)}>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}