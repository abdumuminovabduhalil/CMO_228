import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddDay = () => {
  const navigate = useNavigate();
  
  // Начальное состояние формы
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0], // Сегодняшняя дата по умолчанию
    mood: 'Happy',
    score: 5,
    note: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Важно: json-server ожидает правильный JSON и заголовок Content-Type
    fetch('http://localhost:3000/days', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...formData,
        score: Number(formData.score) // Убеждаемся, что score — это число, а не строка
      }),
    })
    .then((res) => {
      if (res.ok) {
        // Если сохранилось успешно, уходим на главную
        navigate('/');
      } else {
        alert('Ошибка при сохранении данных на сервере');
      }
    })
    .catch((err) => {
      console.error('Ошибка сети:', err);
      alert('Не удалось связаться с сервером. Проверь, запущен ли json-server.');
    });
  };

  return (
    <div className="form-wrapper">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2 className="form-title">Add New Day</h2>
        
        <label>Date</label>
        <input 
          type="date" 
          value={formData.date} 
          onChange={e => setFormData({...formData, date: e.target.value})} 
          required
        />
        
        <label>Mood</label>
        <select 
          value={formData.mood} 
          onChange={e => setFormData({...formData, mood: e.target.value})}
        >
          <option value="Happy">😊 Happy</option>
          <option value="Neutral">😐 Neutral</option>
          <option value="Sad">😢 Sad</option>
        </select>

        <div className="range-group">
          <label>Score: {formData.score}</label>
          <input 
            type="range" 
            min="1" 
            max="10" 
            value={formData.score} 
            onChange={e => setFormData({...formData, score: e.target.value})} 
          />
        </div>

        <label>Note</label>
        <textarea 
          placeholder="What happened today?" 
          value={formData.note} 
          onChange={e => setFormData({...formData, note: e.target.value})} 
        />
        
        <button type="submit" className="btn-save">Save Day</button>
      </form>
    </div>
  );
};

export default AddDay;