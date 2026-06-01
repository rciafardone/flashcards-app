import React from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import ROUTES from "../../app/routes";
import { selectTopics } from "./topicsSlice";
// Import the quiz selector
import { selectQuizzes } from "../quizzes/quizzesSlice";

export default function Topic() {
  const topics = useSelector(selectTopics);
  // Replace the empty object placeholder with the selector
  const quizzes = useSelector(selectQuizzes); 
  let { topicId } = useParams();
  const topic = topics[topicId];

  if (!topic) {
    return <section className="center"><h1>Topic not found</h1></section>;
  }

  // Filter quizzes that belong to this specific topic using its quizIds array
  const topicQuizzes = topic.quizIds.map((id) => quizzes[id]).filter(Boolean);

  return (
    <section className="center">
      <img src={topic.icon} alt="" className="topic-icon" />
      <h1>Topic: {topic.name}</h1>
      <ul className="quizzes-list">
        {topicQuizzes.map((quiz) => (
          <li className="quiz" key={quiz.id}>
            <Link to={ROUTES.quizRoute(quiz.id)}>{quiz.name}</Link>
          </li>
        ))}
      </ul>
      <Link to="/quizzes/new" className="button center">
        Create a New Quiz
      </Link>
    </section>
  );
}