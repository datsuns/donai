import React from 'react';
import './Score.css';

export const CHECKLIST_ITEMS = {
  mind: [
    "頭がスッキリしている",
    "深く集中できる",
    "新しいアイデアが浮かぶ",
    "考えがまとまりやすい",
    "不安や焦りがない"
  ],
  body: [
    "体が軽く感じる",
    "朝スッキリ起きられた",
    "食事がおいしい",
    "十分な睡眠がとれた",
    "痛みやだるさがなく快適だ"
  ],
  heart: [
    "穏やかな自然な気持ちでいる",
    "前向きでやる気がある",
    "人への感謝を感じる",
    "過度なストレスを感じない",
    "楽しいこと・嬉しいことがあった"
  ]
};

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
      <marker id="arrowhead-start" markerWidth="6" markerHeight="6" refX="2" refY="3" orient="auto-start-reverse">
        <polygon points="6,0 0,3 6,6" fill="#A0AEC0" />
      </marker>
      <marker id="arrowhead-end" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
        <polygon points="0,0 6,3 0,6" fill="#A0AEC0" />
      </marker>
    </defs>
    
    {/* Body to Mind (Top-Center to Bottom-Left) */}
    <line x1="38" y1="52" x2="28" y2="65" stroke="#A0AEC0" strokeWidth="1.5" markerStart="url(#arrowhead-start)" markerEnd="url(#arrowhead-end)" />
    
    {/* Body to Heart (Top-Center to Bottom-Right) */}
    <line x1="62" y1="52" x2="72" y2="65" stroke="#A0AEC0" strokeWidth="1.5" markerStart="url(#arrowhead-start)" markerEnd="url(#arrowhead-end)" />
    
    {/* Mind to Heart (Bottom-Left to Bottom-Right) */}
    <line x1="40" y1="80" x2="60" y2="80" stroke="#A0AEC0" strokeWidth="1.5" markerStart="url(#arrowhead-start)" markerEnd="url(#arrowhead-end)" />
  </svg>
);

export default function Score({ scores, setScores }) {
  const handleToggle = (category, index) => {
    setScores(prev => {
      const newCategory = [...prev[category]];
      newCategory[index] = !newCategory[index];
      return { ...prev, [category]: newCategory };
    });
  };

  const calculateTotal = (category) => {
    return scores[category].filter(Boolean).length;
  };

  const mindTotal = calculateTotal('mind');
  const bodyTotal = calculateTotal('body');
  const heartTotal = calculateTotal('heart');
  const grandTotal = mindTotal + bodyTotal + heartTotal;

  const renderChecklist = (category, title) => (
    <div className="check-box-wrapper">
      <ul className="score-check-list">
        {CHECKLIST_ITEMS[category].map((item, idx) => (
          <li key={idx} className="score-check-item">
            <label>
              <input 
                type="checkbox" 
                checked={scores[category][idx] || false}
                onChange={() => handleToggle(category, idx)}
              />
              <span className="check-text">{item}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="score-container">
      {/* Workshet Header */}
      <div className="worksheet-header">
        <span className="header-icon">✍</span> WORKSHEET
      </div>

      {/* Main Container */}
      <div className="score-inner">
        {/* Grand Total */}
        <div className="grand-total-section">
          <span className="sc-label">全体</span>
          <div className="sc-value-group underline-teal">
            <span className="sc-value">{grandTotal}</span>
            <span className="sc-unit">点</span>
          </div>
        </div>

        {/* Triangle Layout Area */}
        <div className="triangle-layout">
          <ArrowsOverlay />

          {/* Body Section (Top Center) */}
          <div className="node-section body-section">
            {renderChecklist('body', 'カラダ')}
            <div className="node-icon-wrapper mt-4">
              <PersonIcon />
            </div>
            <div className="node-score underline-teal">
              <span className="sc-label">カラダ</span>
              <span className="sc-value">{bodyTotal}</span>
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
              <span className="sc-value">{mindTotal}</span>
              <span className="sc-unit">点</span>
            </div>
            {renderChecklist('mind', 'アタマ')}
          </div>

          {/* Heart Section (Bottom Right) */}
          <div className="node-section heart-section">
            <div className="node-icon-wrapper">
              <HeartIcon />
            </div>
            <div className="node-score underline-teal mb-4">
              <span className="sc-label">ココロ</span>
              <span className="sc-value">{heartTotal}</span>
              <span className="sc-unit">点</span>
            </div>
            {renderChecklist('heart', 'ココロ')}
          </div>
        </div>
      </div>
    </div>
  );
}
