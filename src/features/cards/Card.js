import React, { useState } from "react";
import { useSelector } from "react-redux"; // 1. Import useSelector
import { selectCardById } from "./cardsSlice"; // 2. Import the selector from your cardsSlice

export default function Card({ id }) {
  // 3. Replace the placeholder with a call to your curried selector passing the id prop
  const card = useSelector(selectCardById(id)); 
  
  const [flipped, setFlipped] = useState(false);

  // Safeguard in case the card data isn't in state yet
  if (!card) {
    return <li className="card">Loading card...</li>;
  }

  return (
    <li>
      <button className="card" onClick={(e) => setFlipped(!flipped)}>
        {/* 4. Display the front or back depending on the flipped local state */}
        {flipped ? card.back : card.front}
      </button>
    </li>
  );
}