import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DEMO_EMAIL = "demo@uzummarket.com";
const DEMO_PASSWORD = "123456";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const userData = { email };
      localStorage.setItem("user", JSON.stringify(userData)); // 🔥 save to persist
      onLogin(userData);
      navigate("/"); // login bo‘lgach home pagega yuboradi
    } else {
      alert("Email yoki password xato!");
    }
  };

  return (
    <div className="page">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}