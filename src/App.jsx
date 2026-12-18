import { useState } from 'react';
import ProductList from './components/ProductList.jsx';

export default function App() {
  const [showProducts, setShowProducts] = useState(false);
  const [name, setName] = useState('');

  function handleToggleProducts() {
    setShowProducts((previous) => !previous);
  }

  return (
    <main className="app">
      <h1>React Product Dashboard</h1>

      <p className="greeting">Hello, {name}</p>

      <div className="controls">
        <label htmlFor="name-input">Your name</label>
        <input
          id="name-input"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Type your name"
        />
      </div>

      <button type="button" onClick={handleToggleProducts}>
        {showProducts ? 'Hide Products' : 'Show Products'}
      </button>

      {showProducts && <ProductList />}
    </main>
  );
}
