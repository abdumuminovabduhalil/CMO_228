import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const DayDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [day, setDay] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/days/${id}`)
      .then(res => res.json())
      .then(data => setDay(data));
  }, [id]);

  const deleteDay = () => {
    fetch(`http://localhost:3000/days/${id}`, { method: 'DELETE' })
      .then(() => navigate('/'));
  };

  if (!day) return <div>Loading...</div>;

  return (
    <div className="detail-card">
      <div className="mood-badge">😊 {day.mood}</div>
      <h1 className="detail-date">{day.date}</h1>
      <div className="score-section">
        <p>Daily Score</p>
        <div className="bar-bg"><div className="bar-fill" style={{width: `${day.score * 10}%`}}></div></div>
        <div className="score-num">{day.score} / 10</div>
      </div>
      <div className="note-section">
        <p className="label">Your Note</p>
        <p>{day.note || "No notes added."}</p>
      </div>
      <div className="detail-actions">
        <button className="btn-back" onClick={() => navigate('/')}>Back</button>
        <button className="btn-delete" onClick={deleteDay}>Delete</button>
      </div>
    </div>
  );
};

export default DayDetail;