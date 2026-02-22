import React, { useState } from "react";
import { motion } from "framer-motion";
import "./login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [shake, setShake] = useState(false);
  const correctPassword = "secret123";

  function handleLogin(e) {
    e.preventDefault();
    if (password === correctPassword) {
      alert("Welcome, " + username + "!");
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 700);
    }
  }

  return (
    <motion.div
      className={`login-wrap ${shake ? "shake" : ""}`}
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2>Minion Login</h2>
      <p className="subtitle">Join the Banana Squad 🍌</p>

      <form className="form" onSubmit={handleLogin}>
        <input
          className="input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <div className="password-row">
          <input
            className="input"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="show-btn"
            onClick={() => setShowPassword((s) => !s)}
          >
            {showPassword ? "🙈" : "👁️"}
          </button>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          className="login-btn"
          type="submit"
        >
          Login
        </motion.button>
      </form>
    </motion.div>
  );
}
