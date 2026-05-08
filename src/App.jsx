import React, { useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState("");

  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "del", "+",
  ];

  const handleClick = (btn) => {
    if (btn === "C") {
      setValue("");
    } else if (btn === "del") {
      // Remove last character
      setValue((prev) => prev.slice(0, -1));
    } else {
      setValue((prev) => prev + btn);
    }
  };

  const calculate = () => {
    try {
      if (value.trim() === "") return;
      // eslint-disable-next-line no-eval
      const result = eval(value);
      setValue(result.toString());
    } catch (error) {
      setValue("Error");
    }
  };

  return (
    <div className="app">
      <div className="calculator">
        <h2>My rCalculator</h2>

        <input value={value} readOnly className="screen" />

        <div className="grid">
          {/* Clear button */}
          <button onClick={() => handleClick("C")} className="clear">
            C
          </button>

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
