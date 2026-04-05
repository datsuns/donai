import React, { useState } from 'react'
import Score, { CHECKLIST_ITEMS } from './components/Score'
import Worksheet from './components/Worksheet'

function App() {
  const [scores, setScores] = useState({
    mind: new Array(CHECKLIST_ITEMS.mind.length).fill(false),
    body: new Array(CHECKLIST_ITEMS.body.length).fill(false),
    heart: new Array(CHECKLIST_ITEMS.heart.length).fill(false),
  });

  const [notes, setNotes] = useState([]);

  // Calculate Mind score for the Worksheet tank
  const mindScore = scores.mind.filter(Boolean).length;

  return (
    <div className="container">
      <h1 className="header-title">セルフチェックアプリ</h1>
      <p className="text-center mb-4" style={{color: 'var(--text-secondary)', marginBottom: '2rem'}}>
        心・体・気持ちの状態を記録し、自己管理をサポートします。
      </p>
      
      <Score scores={scores} setScores={setScores} />
      
      <Worksheet 
        mindScore={mindScore}
        notes={notes}
        setNotes={setNotes}
      />
    </div>
  )
}

export default App
