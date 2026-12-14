import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login", {
        email,
        password,
      });

      const name = res.data?.usuario?.name || res.data?.user?.name || email;
      setMessage(`Login correcto: ${name}`);
    } catch (err) {
      if (err.response) {
        setMessage(err.response.data?.detail || "Error al iniciar sesión");
      } else {
        setMessage("No se pudo conectar con el backend");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-box">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <label>Correo</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Enviando..." : "Entrar"}
        </button>
      </form>

      {message && <p className="login-message">{message}</p>}
    </div>
  );
}

export default App;