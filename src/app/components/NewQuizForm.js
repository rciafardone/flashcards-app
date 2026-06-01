import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import ROUTES from "../routes";
import { selectTopics } from "../../features/topics/topicsSlice";
import { addQuiz } from "../../features/quizzes/quizzesSlice";
import { addQuizIdToTopic } from "../../features/topics/topicsSlice";
// 1. Import your addCard action creator from the cards slice
import { addCard } from "../../features/cards/cardsSlice";

export default function NewQuizForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const topics = useSelector(selectTopics);
  
  const [name, setName] = useState("");
  const [topicId, setTopicId] = useState("");
  const [cards, setCards] = useState([]); // This local state holds our array of { id, front, back } objects from the form inputs

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.length === 0) {
      return;
    }

    // 2. Initialize an empty array to collect our generated card IDs
    const cardIds = [];

    // 3. Iterate through the cards in the form's local state
    cards.forEach((card) => {
      // Generate a new unique ID for the card
      const newCardId = uuidv4();
      
      // Push this ID into our tracking array
      cardIds.push(newCardId);
      
      // Dispatch the addCard action creator with the expected payload format
      dispatch(addCard({ 
        id: newCardId, 
        front: card.front, 
        back: card.back 
      }));
    });

    const generatedQuizId = uuidv4();

    // 4. Pass the collected cardIds array to the quiz payload
    const quizPayload = {
      id: generatedQuizId,
      name: name,
      topicId: topicId,
      cardIds: cardIds // Now contains all the newly created card IDs!
    };

    // Dispatch actions to associate everything together
    dispatch(addQuiz(quizPayload));
    dispatch(addQuizIdToTopic(quizPayload));
    
    // Navigate back to the quizzes page
    navigate(ROUTES.quizzesRoute());
  };


  const addCardInputs = (e) => {
    e.preventDefault();
    setCards(cards.concat({ id: uuidv4(), front: "", back: "" }));
  };

  const removeCardInputs = (e, index) => {
    e.preventDefault();
    setCards(cards.filter((card, i) => index !== i));
  };

  const updateCardState = (index, side, value) => {
    const newCards = cards.slice();
    newCards[index][side] = value;
    setCards(newCards);
  };

  return (
    <section>
      <h1>Create a new quiz</h1>
      <form onSubmit={handleSubmit}>
        <input
          id="quiz-name"
          value={name}
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Quiz Title"
        />
        <select
          id="quiz-topic"
          onChange={(e) => setTopicId(e.currentTarget.value)}
          placeholder="Topic"
        >
          <option value="">Topic</option>
          {Object.values(topics).map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.name}
            </option>
          ))}
        </select>
        {cards.map((card, index) => (
          <div key={card.id} className="card-front-back">
            <input
              id={`card-front-${index}`}
              value={cards[index].front}
              onChange={(e) =>
                updateCardState(index, "front", e.currentTarget.value)
              }
              placeholder="Front"
            />

            <input
              id={`card-back-${index}`}
              value={cards[index].back}
              onChange={(e) =>
                updateCardState(index, "back", e.currentTarget.value)
              }
              placeholder="Back"
            />

            <button
              onClick={(e) => removeCardInputs(e, index)}
              className="remove-card-button"
            >
              Remove Card
            </button>
          </div>
        ))}
        <div className="actions-container">
          <button onClick={addCardInputs}>Add a Card</button>
          <button type="submit">Create Quiz</button>
        </div>
      </form>
    </section>
  );
}