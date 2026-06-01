import React from "react";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import Card from "../cards/Card";
import ROUTES from "../../app/routes";
// Import the quiz selector
import { selectQuizzes } from "./quizzesSlice";

export default function Quiz() {
  // 1. Pull all quizzes from state
  const quizzes = useSelector(selectQuizzes); 
  let { quizId } = useParams();
  
  // 2. Find the specific quiz matching the URL parameter ID
  const quiz = quizzes[quizId];

  // Safeguard in case the quiz isn't loaded yet or doesn't exist
  if (!quiz) {
    return <section className="center"><h1>Quiz not found</h1></section>;
  }

  return (
    <section className="center">
      <h1>{quiz.name}</h1>
      <ul className="cards-list">
        {quiz.cardIds.map((id) => (
          <Card key={id} id={id} />
        ))}
      </ul>
      <Link to={ROUTES.newQuizRoute()} className="button navigate-to-create-quiz-button">
        Create a New Quiz
      </Link>
    </section>
  );
}