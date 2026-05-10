import { useState } from "react";
import axios from "axios";
import "./Auth.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!form.email || !form.password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/auth/login", form);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        alert("Login successful!");
        navigate("/dashboard");
      } else {
        alert("Login failed: No token received.");
      }

    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error;
      if (msg === "User not found") {
        alert("No account found. Please signup first.");
        navigate("/signup");
      } else if (msg === "Invalid credentials") {
        alert("Wrong password. Please try again or use Forgot Password.");
      } else {
        alert(msg || "Login failed. Make sure backend is running on port 5000.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Login to your account</p>

        <input
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="password"
          type="password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          className="auth-input"
        />

        {/* ✅ FORGOT PASSWORD LINK */}
        <p
          onClick={() => navigate("/forgot-password")}
          style={{
            color: "#38bdf8",
            fontSize: "13px",
            cursor: "pointer",
            textAlign: "right",
            marginBottom: "10px",
            marginTop: "-4px"
          }}
        >
          Forgot password?
        </p>

        <button onClick={submit} className="auth-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={{ marginTop: "12px", color: "#94a3b8", fontSize: "14px" }}>
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")} style={{ color: "#38bdf8", cursor: "pointer" }}>
            Signup here
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;