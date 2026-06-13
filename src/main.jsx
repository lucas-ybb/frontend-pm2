import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [message, setMessage] = useState('Đang gọi API...');
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000';

  useEffect(() => {
    fetch(`${apiUrl}/api/hello`)
      .then((res) => res.json())
      .then((data) => setMessage(data.message || 'API OK'))
      .catch(() => setMessage('Không gọi được API. Kiểm tra backend và VITE_API_URL.'));
  }, [apiUrl]);

  return (
    <main className="page">
      <h1>Frontend App</h1>
      <p>{message}</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
