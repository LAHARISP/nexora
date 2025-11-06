// App.js
import React from 'react';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css'; // Add some basic styles

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Vibe Commerce</h1>
      </header>
      <main>
        <ProductList />
        <Cart />
      </main>
    </div>
  );
}
export default App;