import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import CartSummary from './components/CartSummary';
import { useState } from 'react';

function App() {
  //create a state
  const [cart, setCart] = useState([]);
  return (
    <div className="App">
     
      <ProductList cart={cart} setCart={setCart}/>
      <CartSummary cart={cart}/>
       <Navbar cartCount={cart.length}/>
      
    </div>
  );
}

export default App;
