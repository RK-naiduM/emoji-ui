import React from "react";
import Login from "./components/Login";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <div className="left-panel">
        <div className="minion-container">
          <img src="/images/minion1.png" alt="Minion 1" className="minion minion-1" />
          <img src="/images/minion2.png" alt="Minion 2" className="minion minion-2" />
        </div>
      </div>

      <div className="right-panel">
        <Login />
      </div>
    </div>
  );
}
