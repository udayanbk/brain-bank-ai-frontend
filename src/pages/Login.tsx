import { useState } from "react";
import { setToken } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }: any) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const res = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.token) {
      setToken(data.token);
      // onLogin();
      navigate("/home")
    } else {
      alert("Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "120px auto", textAlign: "center" }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <button
        onClick={login}
        style={{
          width: "100%",
          padding: 12,
          background: "black",
          color: "white",
        }}
      >
        Login
      </button>
    </div>
  );
}
