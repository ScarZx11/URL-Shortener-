import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/shorten', { longUrl });
      console.log("✅ Backend response:", res.data);
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      console.error("❌ Error response:", err.response?.data || err.message);
      alert("Invalid URL or Server Error");
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h2>🔗 <strong>URL Shortener</strong></h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter long URL"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          style={{ padding: '10px', width: '300px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', marginLeft: '10px' }}>
          Shorten
        </button>
      </form>
      {shortUrl && (
        <div style={{ marginTop: '20px' }}>
          <p><strong>Short URL:</strong></p>
          <a href={shortUrl} target="_blank" rel="noreferrer" style={{ color: "purple" }}>
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
}

export default App;
