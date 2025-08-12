
import React, { useState } from 'react'

const questions = [
  { q: 'What does RESPA stand for?', options: ['Real Estate Settlement Procedures Act', 'Real Estate Sales Protection Act', 'Residential Estate Security Protection Act'], answer: 0 },
  { q: 'Which law regulates credit advertising?', options: ['RESPA', 'TILA', 'ECOA'], answer: 1 },
]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [showScore, setShowScore] = useState(false)

  const handleAnswer = (i) => {
    if (i === questions[current].answer) setScore(score + 1)
    const next = current + 1
    if (next < questions.length) setCurrent(next)
    else setShowScore(true)
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>NMLS Federal Law Quiz</h1>
      {showScore ? (
        <h2>Your score: {score}/{questions.length}</h2>
      ) : (
        <div>
          <h3>{questions[current].q}</h3>
          {questions[current].options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(i)} style={{ display: 'block', margin: '5px 0' }}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
