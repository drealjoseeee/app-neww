// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { add, subtract, multiply, divide } from './math';

function App() {
  const num1 = 20;
  const num2 = 5;

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Math Module Example</h1>
      <p>{num1} + {num2} = {add(num1, num2)}</p>
      <p>{num1} - {num2} = {subtract(num1, num2)}</p>
      <p>{num1} × {num2} = {multiply(num1, num2)}</p>
      <p>{num1} ÷ {num2} = {divide(num1, num2)}</p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);


