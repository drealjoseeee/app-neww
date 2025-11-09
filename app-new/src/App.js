import React from "react";
import { add, subtract, multiply, divide } from "./math";

function App() {
  return (
    <div>
      <h2>Math Module Example</h2>
      <p>Addition (10 + 5): {add(10, 5)}</p>
      <p>Subtraction (10 - 5): {subtract(10, 5)}</p>
      <p>Multiplication (10 × 5): {multiply(10, 5)}</p>
      <p>Division (10 ÷ 5): {divide(10, 5)}</p>
    </div>
  );
}

export default App;
