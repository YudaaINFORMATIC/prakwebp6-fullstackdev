import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/books');
      if (!response.ok) {
        throw new Error('Data not found');
      }
      const data = await response.json();
      setItems(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) return <div className="App">Loading...</div>;
  if (error) return <div className="App">Error: {error}</div>;

  return (
    <div className="App">
      <header className="App-header">
        <h1>Library Catalog</h1>
        <div className="items-container">
          {items.map((book) => (
            <div key={book.id} className="item-card">
              <div className="category-badge">{book.category}</div>
              <h2>{book.title}</h2>
              <p className="author">by {book.author}</p>
              <p className="year">Published: {book.year}</p>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;
