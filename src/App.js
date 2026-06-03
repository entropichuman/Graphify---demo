import { useState } from 'react';
import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import ArchetypeAssessment from './trivia/archetype-quiz';
import GenerationQuiz from './trivia/generation-quiz';
import HyderabadiQuiz from './trivia/hyderabadi-quiz';

const quizzes = [
  {
    id: 'archetype',
    title: 'Archetype Assessment',
    description: 'Discover your personality archetype — Alpha, Sigma, Beta, or Omega?',
    emoji: '🐺',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    component: ArchetypeAssessment,
  },
  {
    id: 'generation',
    title: 'Generation Quiz',
    description: 'Find out which generation you truly belong to — Boomer, Gen X, Millennial, or Gen Z?',
    emoji: '📅',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    component: GenerationQuiz,
  },
  {
    id: 'hyderabadi',
    title: 'Hyderabadi Quiz',
    description: 'How Hyderabadi are you really? Biryani, chai, and Charminar await!',
    emoji: '🕌',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    component: HyderabadiQuiz,
  },
   {
    id: '90s',
    title: '90s Quiz',
    description: 'Test your knowledge of the 1990s — music, movies, and more!',
    emoji: '🎤',
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)',
    component: HyderabadiQuiz,
  },
];

function App() {
  const [activeQuiz, setActiveQuiz] = useState(null);

  const ActiveComponent = activeQuiz?.component;

  return (
    <div className="App">
      {activeQuiz ? (
        <div className="quiz-view">
          <button className="back-btn" onClick={() => setActiveQuiz(null)}>
            ← Back to Quizzes
          </button>
          <ActiveComponent />
        </div>
      ) : (
        <div className="home">
          <h1 className="home-title">🎯 Xcited Trivia</h1>
          <p className="home-subtitle">Pick a quiz and find out something fun about yourself!</p>
          <div className="card-grid">
            {quizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="quiz-card"
                style={{ background: quiz.gradient }}
                onClick={() => setActiveQuiz(quiz)}
              >
                {quiz.image && <img src={quiz.image} alt={`${quiz.title} thumbnail`} className="quiz-card-image" />}
                <span className="quiz-card-emoji">{quiz.emoji}</span>
                <h2 className="quiz-card-title">{quiz.title}</h2>
                <p className="quiz-card-desc">{quiz.description}</p>
                <span className="quiz-card-cta">Start Quiz →</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
