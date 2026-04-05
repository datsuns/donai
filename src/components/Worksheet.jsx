import React, { useState, useRef } from 'react';
import './Worksheet.css';

export default function Worksheet({ mindScore, notes, setNotes }) {
  const [inputText, setInputText] = useState('');
  const [noteType, setNoteType] = useState('positive');
  const boardRef = useRef(null);

  // Drag state
  const [draggingId, setDraggingId] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // Default position near top center based on type
    const defaultX = noteType === 'positive' ? 50 : 250;
    const defaultY = 50;

    const newNote = {
      id: Date.now().toString(),
      text: inputText,
      type: noteType,
      x: defaultX + Math.random() * 20,
      y: defaultY + Math.random() * 20
    };

    setNotes(prev => [...prev, newNote]);
    setInputText('');
  };

  const handleDelete = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  // Drag handlers
  const handlePointerDown = (e, id, currentX, currentY) => {
    e.preventDefault(); // Stop text selection
    // Capture pointer events on the board rather than the window to keep it contained,
    // actually doing it on the board onMove is enough.
    const boardRect = boardRef.current.getBoundingClientRect();
    const offsetX = e.clientX - boardRect.left - currentX;
    const offsetY = e.clientY - boardRect.top - currentY;
    
    setDraggingId(id);
    setDragOffset({ x: offsetX, y: offsetY });
  };

  const handlePointerMove = (e) => {
    if (!draggingId) return;
    const boardRect = boardRef.current.getBoundingClientRect();
    const newX = e.clientX - boardRect.left - dragOffset.x;
    const newY = e.clientY - boardRect.top - dragOffset.y;
    
    setNotes(prev => prev.map(n => 
      n.id === draggingId 
        ? { ...n, x: newX, y: newY } 
        : n
    ));
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  const fillPercentage = (mindScore / 5) * 100;

  return (
    <div className="card worksheet-container">
      <h2 className="score-title">心理的リソースのタンク（アタマ）</h2>
      <p className="text-center mb-4 text-secondary text-sm">
        プラス要因（入ってくるもの）とマイナス要因（出ていくもの）を整理しましょう。
        付箋はドラッグして自由に配置できます。
      </p>

      {/* Input controls */}
      <form onSubmit={handleAddNote} className="note-controls flex justify-center gap-4 mb-4 items-center">
        <input 
          type="text" 
          placeholder="要因を入力..." 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="note-input"
        />
        <select 
          value={noteType} 
          onChange={(e) => setNoteType(e.target.value)}
          className="note-select"
        >
          <option value="positive">プラス要因 (Inflow)</option>
          <option value="negative">マイナス要因 (Outflow)</option>
        </select>
        <button type="submit" className="add-note-btn">追加</button>
      </form>

      {/* Interactive Board */}
      <div 
        className="worksheet-board"
        ref={boardRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Central Tank Visualization */}
        <div className="tank-wrapper">
          <div className="tank-container">
            <div className="tank-water" style={{ height: `${fillPercentage}%` }}></div>
            <div className="tank-overlay">
              <span>{mindScore} / 5</span>
              <span className="tank-label">エネルギー</span>
            </div>
          </div>
        </div>

        {/* Existing Notes */}
        {notes.map(note => (
          <div 
            key={note.id}
            className={`sticky-note ${note.type}`}
            style={{ 
              transform: `translate(${note.x}px, ${note.y}px)`,
              zIndex: draggingId === note.id ? 10 : 1
            }}
            onPointerDown={(e) => handlePointerDown(e, note.id, note.x, note.y)}
          >
            <button className="del-btn" onClick={() => handleDelete(note.id)}>✕</button>
            <div className="note-text">{note.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
