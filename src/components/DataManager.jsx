import React, { useRef } from 'react';
import './DataManager.css';

export default function DataManager({ scores, notes, onImport }) {
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const data = { scores, notes };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'self_check_data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        if (data.scores && data.notes) {
          onImport(data.scores, data.notes);
          alert('正常にデータをインポートしました。');
        } else {
          alert('不正なデータ形式です。（正しいJSONファイルを選択してください）');
        }
      } catch (err) {
        alert('ファイルの読み込みに失敗しました。');
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // inputをリセット
  };

  return (
    <div className="data-manager">
      <div className="manager-inner">
        <span className="manager-title">データ管理</span>
        <div className="manager-actions">
          <button onClick={handleExport} className="btn-export">
            エクスポート (保存)
          </button>
          
          <button onClick={handleImportClick} className="btn-import">
            インポート (復元)
          </button>
          <input 
            type="file" 
            accept=".json" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            style={{ display: 'none' }} 
          />
        </div>
      </div>
    </div>
  );
}
