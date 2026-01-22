import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // ===== ADMIN DEMO =====
    if (email === "admin@gmail.com" && password === "123456") {
      localStorage.setItem("token", "demo-jwt-token");
      localStorage.setItem("role", "ADMIN");
      navigate("/dashboard");
      return;
    }

    // ===== STAFF DEMO =====
    if (email === "staff@gmail.com" && password === "123456") {
      localStorage.setItem("token", "demo-jwt-token");
      localStorage.setItem("role", "STAFF");
      navigate("/inventory");
      return;
    }

    alert("Sai email hoặc mật khẩu");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-4">Admin Login</h3>

      <form onSubmit={handleLogin}>
        <input
          className="form-control mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-dark w-100" type="submit">
          Login
        </button>
      </form>

      <small className="text-muted d-block mt-3">
        ADMIN: admin@gmail.com / 123456 <br />
        STAFF: staff@gmail.com / 123456
      </small>
    </div>
  );
};

export default Login;
