import React, { useState, useEffect } from 'react'
import Score from './components/Score'
import Worksheet from './components/Worksheet'
import TrendGraph from './components/TrendGraph'
import DataManager from './components/DataManager'

const DEFAULT_SCORES = {
  mind: { score: 5, topics: [] },
  body: { score: 5, topics: [] },
  heart: { score: 5, topics: [] }
};

const getTodayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function App() {
  const [currentDate, setCurrentDate] = useState(getTodayStr());
  const [historyData, setHistoryData] = useState({});
  const [scores, setScores] = useState(DEFAULT_SCORES);
  const [notes, setNotes] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage
  useEffect(() => {
    const savedHistory = localStorage.getItem('donai_history');
    let loadedHistory = {};
    
    if (savedHistory) {
      try {
        loadedHistory = JSON.parse(savedHistory);
      } catch (e) {}
    } else {
      // 過去データのマイグレーション（古いdonai_scores/notesがある場合は今日の日付に移行）
      const savedScores = localStorage.getItem('donai_scores');
      const savedNotes = localStorage.getItem('donai_notes');
      
      if (savedScores || savedNotes) {
        let oldScores = DEFAULT_SCORES;
        let oldNotes = [];
        try {
          if (savedScores) {
            const parsed = JSON.parse(savedScores);
            if (parsed.mind && typeof parsed.mind.score === 'number') {
              oldScores = parsed;
            }
          }
          if (savedNotes) {
            const parsed = JSON.parse(savedNotes);
            if (Array.isArray(parsed)) oldNotes = parsed;
          }
        } catch(e) {}
        loadedHistory[getTodayStr()] = { scores: oldScores, notes: oldNotes };
      }
    }
    
    setHistoryData(loadedHistory);
    
    // 今日のデータがあれば読み込む
    const initialDate = getTodayStr();
    if (loadedHistory[initialDate]) {
      setScores(loadedHistory[initialDate].scores);
      setNotes(loadedHistory[initialDate].notes);
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage automatically
  useEffect(() => {
    if (!isLoaded) return;
    
    setHistoryData(prev => {
      const next = { ...prev, [currentDate]: { scores, notes } };
      localStorage.setItem('donai_history', JSON.stringify(next));
      return next;
    });
  }, [scores, notes, currentDate, isLoaded]);

  const handleDateChange = (newDate) => {
    setCurrentDate(newDate);
    if (historyData[newDate]) {
      setScores(historyData[newDate].scores);
      setNotes(historyData[newDate].notes);
    } else {
      setScores(DEFAULT_SCORES);
      setNotes([]);
    }
  };

  const handleImport = (importedHistory) => {
    if (importedHistory && typeof importedHistory === 'object') {
      setHistoryData(importedHistory);
      
      const today = getTodayStr();
      if (importedHistory[today]) {
        setCurrentDate(today);
        setScores(importedHistory[today].scores);
        setNotes(importedHistory[today].notes);
      } else {
        const dates = Object.keys(importedHistory).sort().reverse();
        if (dates.length > 0) {
          setCurrentDate(dates[0]);
          setScores(importedHistory[dates[0]].scores);
          setNotes(importedHistory[dates[0]].notes);
        } else {
          setCurrentDate(today);
          setScores(DEFAULT_SCORES);
          setNotes([]);
        }
      }
    } else {
      alert('無効なデータです。');
    }
  };

  return (
    <div className="container">
      <h1 className="header-title">セルフチェックアプリ</h1>
      <p className="text-center mb-4" style={{color: 'var(--text-secondary)', marginBottom: '1rem'}}>
        心・体・気持ちの状態を記録し、自己管理をサポートします。
      </p>

      {/* Date Selector */}
      <div className="date-selector-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label style={{ color: 'var(--text-secondary)', fontWeight: 'bold' }}>📅 記録日:</label>
          <select 
            value={currentDate}
            onChange={(e) => handleDateChange(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border)', background: 'white', color: 'var(--text)', cursor: 'pointer', minWidth: '180px' }}
          >
            {!Object.keys(historyData).includes(currentDate) && currentDate !== getTodayStr() && (
              <option value={currentDate}>{currentDate} (新規登録)</option>
            )}
            {Object.keys(historyData).includes(getTodayStr()) ? null : (
              <option value={getTodayStr()}>{getTodayStr()} (今日・未記録)</option>
            )}
            {Object.keys(historyData).sort().reverse().map(dateStr => (
              <option key={dateStr} value={dateStr}>
                {dateStr} {dateStr === getTodayStr() ? "(今日)" : "✔️"}
              </option>
            ))}
          </select>
        </div>
        
        <div style={{ position: 'relative' }}>
          <input 
            type="date" 
            onChange={(e) => {
              if(e.target.value) handleDateChange(e.target.value);
            }}
            max={getTodayStr()}
            style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid var(--border)', background: 'white', color: 'var(--text)', cursor: 'pointer' }}
            title="過去の日付を直接指定する"
          />
        </div>
      </div>
      
      <Score scores={scores} setScores={setScores} />
      
      <Worksheet 
        totalScore={scores.mind.score + scores.body.score + scores.heart.score}
        notes={notes}
        setNotes={setNotes}
      />

      <TrendGraph historyData={historyData} />

      <DataManager 
        historyData={historyData}
        onImport={handleImport}
      />
    </div>
  )
}

export default App
