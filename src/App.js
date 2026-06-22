// import logo from './logo.svg';
import './App.css';
import React, { useState } from "react";

const App = () => {

  const [result, setResult] = useState("");

  const getData = () => {
    fetch("http://localhost:8080/hello")
      .then(response => response.text())
      .then(data => setResult(data));
  };

  return (
    <div style={{textAlign:"center", marginTop:""}}>
      <h1>This is React Frontend</h1>

      <button onClick={getData}>
        Click Me
      </button>

      <h2>{result}</h2>
    </div>
  );
};

export default App;