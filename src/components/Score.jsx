import React, { useState } from 'react';
import './Score.css';

const PersonIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="teal-icon">
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"></path>
    <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"></path>
  </svg>
);

const HeadIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="teal-icon">
    <path d="M12.5 3a8.5 8.5 0 0 0-8 11.5c-1 1-1.5 2-1.5 3.5V20c0 1 1 1 1 1h4c0 0 1 0 1.5-1l1-1"></path>
    <path d="M10.5 20v-2"></path>
    <path d="M10.5 18H8.5"></path>
    <path d="M8.5 18v-2"></path>
    <path d="M8.5 16h2"></path>
    <path d="M20.5 11.5a8.5 8.5 0 0 0-8-8.5"></path>
  </svg>
);

const HeartIcon = () => (
  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="teal-icon">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const ArrowsOverlay = () => (
  <svg className="arrows-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs>
      {/* userSpaceOnUseでストローク幅の影響をリセットし、きれいな三角形を描画 */}
      <marker id="arrowhead-start" markerWidth="8" markerHeight="8" refX="0" refY="4" orient="auto" markerUnits="userSpaceOnUse">
        <polygon points="8,0 0,4 8,8" fill="#A0AEC0" />
      </marker>
      <marker id="arrowhead-end" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse">
        <polygon points="0,0 8,4 0,8" fill="#A0AEC0" />
      </marker>
    </defs>
    
    {/* Body to Mind (長さを短くし、開始位置を下げる) */}
    <line x1="38" y1="46" x2="30" y2="60" stroke="#A0AEC0" strokeWidth="1" markerStart="url(#arrowhead-start)" markerEnd="url(#arrowhead-end)" />
    
    {/* Body to Heart */}
    <line x1="62" y1="46" x2="70" y2="60" stroke="#A0AEC0" strokeWidth="1" markerStart="url(#arrowhead-start)" markerEnd="url(#arrowhead-end)" />
    
    {/* Mind to Heart */}
    <line x1="42" y1="72" x2="58" y2="72" stroke="#A0AEC0" strokeWidth="1" markerStart="url(#arrowhead-start)" markerEnd="url(#arrowhead-end)" />
  </svg>
);

export default function Score({ scores, setScores }) {
  const [inputValues, setInputValues] = useState({ mind: '', body: '', heart: '' });

  const handleScoreChange = (category, value) => {
    setScores(prev => ({
      ...prev,
      [category]: { ...prev[category], score: parseInt(value, 10) }
    }));
  };

  const handleAddTopic = (e, category) => {
    e.preventDefault();
    const text = inputValues[category].trim();
    if (!text) return;
    setScores(prev => ({
      ...prev,
      [category]: { ...prev[category], topics: [...prev[category].topics, text] }
    }));
    setInputValues(prev => ({ ...prev, [category]: '' }));
  };

  const handleDeleteTopic = (category, index) => {
    setScores(prev => {
      const newTopics = [...prev[category].topics];
      newTopics.splice(index, 1);
      return {
        ...prev,
        [category]: { ...prev[category], topics: newTopics }
      };
    });
  };

  const grandTotal = scores.mind.score + scores.body.score + scores.heart.score;

  const renderTopics = (category, title) => (
    <div className="topics-box-wrapper">
      <ul className="topics-list">
        {scores[category].topics.map((item, idx) => (
          <li key={idx} className="topic-item">
            <span className="topic-text">✔ {item}</span>
            <button type="button" onClick={() => handleDeleteTopic(category, idx)} className="topic-del-btn">✕</button>
          </li>
        ))}
      </ul>
      <form onSubmit={(e) => handleAddTopic(e, category)} className="add-topic-form">
        <input 
          type="text" 
          value={inputValues[category]}
          onChange={(e) => setInputValues(prev => ({ ...prev, [category]: e.target.value }))}
          placeholder="＋ トピックを追加"
          className="topic-input"
        />
      </form>
    </div>
  );

  const ScoreDropdown = ({ category }) => (
    <select 
      className="score-dropdown"
      value={scores[category].score}
      onChange={(e) => handleScoreChange(category, e.target.value)}
    >
      {[...Array(11)].map((_, i) => (
        <option key={i} value={i}>{i}</option>
      ))}
    </select>
  );

  return (
    <div className="score-container">
      <div className="worksheet-header">
        <span className="header-icon">✍</span> WORKSHEET
      </div>

      <div className="score-inner">
        <div className="triangle-layout">
          <ArrowsOverlay />

          {/* Center (Grand Total) */}
          <div className="center-total-section">
            <span className="sc-label">全体</span>
            <div className="sc-value-group underline-teal">
              <span className="sc-value grand-val">{grandTotal}</span>
              <span className="sc-unit">点</span>
            </div>
          </div>

          {/* Body Section (Top Center) */}
          <div className="node-section body-section">
            {renderTopics('body', 'カラダ')}
            <div className="node-icon-wrapper mt-4">
              <PersonIcon />
            </div>
            <div className="node-score underline-teal">
              <span className="sc-label">カラダ</span>
              <ScoreDropdown category="body" />
              <span className="sc-unit">点</span>
            </div>
          </div>

          {/* Mind Section (Bottom Left) */}
          <div className="node-section mind-section">
            <div className="node-icon-wrapper">
              <HeadIcon />
            </div>
            <div className="node-score underline-teal mb-4">
              <span className="sc-label">アタマ</span>
              <ScoreDropdown category="mind" />
              <span className="sc-unit">点</span>
            </div>
            {renderTopics('mind', 'アタマ')}
          </div>

          {/* Heart Section (Bottom Right) */}
          <div className="node-section heart-section">
            <div className="node-icon-wrapper">
              <HeartIcon />
            </div>
            <div className="node-score underline-teal mb-4">
              <span className="sc-label">ココロ</span>
              <ScoreDropdown category="heart" />
              <span className="sc-unit">点</span>
            </div>
            {renderTopics('heart', 'ココロ')}
          </div>
        </div>
      </div>
    </div>
  );
}
