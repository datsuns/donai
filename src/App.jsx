import React, { useState, useEffect } from 'react'
import Score, { CHECKLIST_ITEMS } from './components/Score'
import Worksheet from './components/Worksheet'
import DataManager from './components/DataManager'

function App() {
  const [scores, setScores] = useState({
    mind: new Array(CHECKLIST_ITEMS.mind.length).fill(false),
    body: new Array(CHECKLIST_ITEMS.body.length).fill(false),
    heart: new Array(CHECKLIST_ITEMS.heart.length).fill(false),
  });

  const [notes, setNotes] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedScores = localStorage.getItem('donai_scores');
    const savedNotes = localStorage.getItem('donai_notes');
    if (savedScores) setScores(JSON.parse(savedScores));
    if (savedNotes) {
      // Validate structure roughly
      const parsedNotes = JSON.parse(savedNotes);
      if (Array.isArray(parsedNotes)) {
        setNotes(parsedNotes);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('donai_scores', JSON.stringify(scores));
      localStorage.setItem('donai_notes', JSON.stringify(notes));
    }
  }, [scores, notes, isLoaded]);

  const handleImport = (importedScores, importedNotes) => {
    setScores(importedScores);
    setNotes(importedNotes);
  };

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

      <DataManager 
        scores={scores}
        notes={notes}
        onImport={handleImport}
      />
    </div>
  )
}

export default App
