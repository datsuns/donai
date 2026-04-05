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
  const maxTotal = 15;

  return (
    <div className="card score-container">
      <h2 className="score-title">今日のスコア</h2>
      
      <div className="score-summary">
        <div className="grand-total">
          <span className="total-label">全体スコア:</span>
          <span className="total-value">{Math.round((grandTotal / maxTotal) * 100)}<span className="total-unit">pt</span></span>
        </div>
      </div>

      <div className="categories-grid">
        <div className="category-col">
          <h3 className="category-header" style={{ color: 'var(--accent-mind)' }}>アタマ (Mind)</h3>
          <div className="score-progress">
            <div className="progress-bar" style={{ backgroundColor: 'var(--accent-mind)', width: `${(mindTotal/5)*100}%` }}></div>
          </div>
          <p className="sub-score">{mindTotal} / 5</p>
          <ul className="checklist">
            {CHECKLIST_ITEMS.mind.map((item, idx) => (
              <li key={idx} className="check-item">
                <label>
                  <input 
                    type="checkbox" 
                    checked={scores.mind[idx] || false}
                    onChange={() => handleToggle('mind', idx)}
                  />
                  <span className="check-text">{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="category-col">
          <h3 className="category-header" style={{ color: 'var(--accent-body)' }}>カラダ (Body)</h3>
          <div className="score-progress">
            <div className="progress-bar" style={{ backgroundColor: 'var(--accent-body)', width: `${(bodyTotal/5)*100}%` }}></div>
          </div>
          <p className="sub-score">{bodyTotal} / 5</p>
          <ul className="checklist">
            {CHECKLIST_ITEMS.body.map((item, idx) => (
              <li key={idx} className="check-item">
                <label>
                  <input 
                    type="checkbox" 
                    checked={scores.body[idx] || false}
                    onChange={() => handleToggle('body', idx)}
                  />
                  <span className="check-text">{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>

        <div className="category-col">
          <h3 className="category-header" style={{ color: 'var(--accent-heart)' }}>ココロ (Heart)</h3>
          <div className="score-progress">
            <div className="progress-bar" style={{ backgroundColor: 'var(--accent-heart)', width: `${(heartTotal/5)*100}%` }}></div>
          </div>
          <p className="sub-score">{heartTotal} / 5</p>
          <ul className="checklist">
            {CHECKLIST_ITEMS.heart.map((item, idx) => (
              <li key={idx} className="check-item">
                <label>
                  <input 
                    type="checkbox" 
                    checked={scores.heart[idx] || false}
                    onChange={() => handleToggle('heart', idx)}
                  />
                  <span className="check-text">{item}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
