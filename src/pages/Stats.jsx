import React, { useState, useEffect } from 'react';

const Stats = () => {
  const [days, setDays] = useState([]);

  useEffect(() => {
    // Используем твой порт 3000
    fetch('http://localhost:3000/days')
      .then(res => {
        if (!res.ok) throw new Error('Ошибка сервера');
        return res.json();
      })
      .then(data => {
        console.log("Данные для статистики получены:", data);
        setDays(data);
      })
      .catch(err => console.error("Не удалось загрузить статс:", err));
  }, []);

  // Считаем показатели
  const happy = days.filter(d => Number(d.score) >= 7).length;
  const sad = days.filter(d => Number(d.score) <= 4).length;
  const avg = days.length 
    ? (days.reduce((s, d) => s + Number(d.score), 0) / days.length).toFixed(1) 
    : "0.0";

  return (
    <div className="stats-grid">
      <div className="stat-item happy">
        <h3>Happy Days</h3>
        <p className="stat-value">{happy}</p>
      </div>
      <div className="stat-item sad">
        <h3>Sad Days</h3>
        <p className="stat-value">{sad}</p>
      </div>
      <div className="stat-item average">
        <h3>Average Score</h3>
        <p className="stat-value">{avg}</p>
      </div>
    </div>
  );
};

export default Stats;