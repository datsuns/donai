import React, { useState, useEffect } from 'react'
import Score from './components/Score'
import Worksheet from './components/Worksheet'
import DataManager from './components/DataManager'

const DEFAULT_SCORES = {
  mind: { score: 5, topics: [] },
  body: { score: 5, topics: [] },
  heart: { score: 5, topics: [] }
};

function App() {
  const [scores, setScores] = useState(DEFAULT_SCORES);
  const [notes, setNotes] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedScores = localStorage.getItem('donai_scores');
    const savedNotes = localStorage.getItem('donai_notes');
    
    if (savedScores) {
      try {
        const parsedData = JSON.parse(savedScores);
        // 新しいデータ形式(scoreプロパティが存在する)かチェックし、古い形式ならリセット
        if (parsedData.mind && typeof parsedData.mind.score === 'number') {
          setScores(parsedData);
        }
      } catch (e) {
        // Ignored
      }
    }
    
    if (savedNotes) {
      try {
        const parsedNotes = JSON.parse(savedNotes);
        if (Array.isArray(parsedNotes)) {
          setNotes(parsedNotes);
        }
      } catch (e) {
        // Ignored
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
    if (importedScores.mind && typeof importedScores.mind.score === 'number') {
      setScores(importedScores);
    } else {
      alert('無効または古いフォーマットのデータです。');
      return;
    }
    setNotes(importedNotes);
  };

  return (
    <div className="container">
      <h1 className="header-title">セルフチェックアプリ</h1>
      <p className="text-center mb-4" style={{color: 'var(--text-secondary)', marginBottom: '2rem'}}>
        心・体・気持ちの状態を記録し、自己管理をサポートします。
      </p>
      
      <Score scores={scores} setScores={setScores} />
      
      <Worksheet 
        totalScore={scores.mind.score + scores.body.score + scores.heart.score}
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
