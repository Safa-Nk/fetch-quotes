import React, { useState, useEffect } from "react";

export default function App() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    const fetchQuotes = async () => {
      try {
        const response = await fetch("https://dummyjson.com/quotes");
        const data = await response.json();
        setQuotes(data.quotes.slice(0, 10));
      } catch (error) {
        console.error("Error fetching quotes:", error);
      }
    };

    fetchQuotes();
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#646cff' }}>First 10 Quotes</h1>
      <hr />
      
      {quotes.map((quote) => (
        <h1 key={quote.id} style={{ fontSize: '1.2rem', margin: '20px 0', fontWeight: '500' }}>
          "{quote.quote}" — <span style={{ color: '#535bf2' }}>{quote.author}</span>
        </h1>
      ))}
    </div>
  );
}