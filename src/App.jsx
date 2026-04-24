import React, { useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","C","+",
  ];

  const handleClick = (btn) => {
    if (btn === "C") {
      setValue("");
    } else {
      setValue(value + btn);
    }
  };

  const calculate = () => {
    try {
      setValue(eval(value).toString());
    } catch {
      setValue("Error");
    }
  };

  return (
    <div className="app">
      <div className="calculator">
        <h2> My Calculator</h2>

        <input value={value} readOnly className="screen" />

        <div className="grid">
          {buttons.map((btn, i) => (
            <button key={i} onClick={() => handleClick(btn)}>
              {btn}
            </button>
          ))}
        </div>

        <button className="equal" onClick={calculate}>
          =
        </button>
      </div>
    </div>
  );
}

export default App;