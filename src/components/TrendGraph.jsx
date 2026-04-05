import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './TrendGraph.css';

export default function TrendGraph({ historyData }) {
  // Convert history object into a sorted array of objects suitable for Recharts
  const chartData = Object.entries(historyData)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([dateStr, data]) => {
      const mind = data.scores?.mind?.score || 0;
      const body = data.scores?.body?.score || 0;
      const heart = data.scores?.heart?.score || 0;
      return {
        name: dateStr,
        mind,
        body,
        heart,
        total: mind + body + heart,
      };
    });

  if (chartData.length === 0) {
    return (
      <div className="card trend-container">
        <h2 className="score-title">過去のスコア推移</h2>
        <div className="no-data-msg">
          記録されたデータがありません。
        </div>
      </div>
    );
  }

  return (
    <div className="card trend-container">
      <h2 className="score-title">過去のスコア推移</h2>
      <p className="text-center mb-4 text-secondary text-sm">
        日別のデータをグラフで確認できます。凡例をクリックすると線の表示・非表示を切り替えられます。
      </p>
      
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={chartData}
            margin={{
              top: 5,
              right: 20,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="name" tick={{fill: '#718096', fontSize: 12}} axisLine={{stroke: '#E2E8F0'}} tickLine={false} />
            <YAxis tick={{fill: '#718096', fontSize: 12}} axisLine={false} tickLine={false} domain={[0, 30]} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            />
            <Legend wrapperStyle={{ paddingTop: '10px' }} />
            <Line type="monotone" dataKey="total" name="全体 (Total)" stroke="#4A5568" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="mind" name="アタマ (Mind)" stroke="#319795" strokeWidth={2} />
            <Line type="monotone" dataKey="body" name="カラダ (Body)" stroke="#E53E3E" strokeWidth={2} />
            <Line type="monotone" dataKey="heart" name="ココロ (Heart)" stroke="#DD6B20" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
