import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [days, setDays] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/days')
      .then(res => res.json())
      .then(data => setDays(data))
      .catch(err => console.error("Ошибка загрузки:", err));
  }, []);

  const avg = days.length 
    ? (days.reduce((sum, day) => sum + Number(day.score), 0) / days.length).toFixed(1) 
    : "0.0";

  return (
    <div>
      <h2 className="page-title">Average Score: {avg}</h2>
      <div className="grid">
        {days.map(day => (
          <Link to={`/day/${day.id}`} key={day.id} className="card">
            <div className={`dot ${day.score > 7 ? 'dot-green' : day.score > 4 ? 'dot-yellow' : 'dot-red'}`}></div>
            <div className="card-date">{day.date}</div>
            <div className="card-score">Score: {day.score}</div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;