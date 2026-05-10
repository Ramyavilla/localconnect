import { useState } from "react";
import axios from "axios";
import "./Auth.css";
import { useNavigate } from "react-router-dom";

const SECURITY_QUESTIONS = [
  "What was the name of your first pet?",
  "What is your mother's maiden name?",
  "What was the name of your first school?",
  "What is your favourite movie?",
  "What city were you born in?",
  "What is your favourite food?",
  "What was your childhood nickname?",
  "What is the name of your best friend?",
];

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    securityQuestion: "",
    securityAnswer: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill Name, Email and Password");
      return;
    }
    if (form.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }
    if (!form.securityQuestion || !form.securityAnswer) {
      alert("Please choose a security question and answer — needed for password recovery");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/auth/signup", form);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        alert("Account created! Welcome to LocalConnect!");
        navigate("/dashboard");
      } else {
        navigate("/login");
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || "Signup failed";
      if (msg.includes("already exists")) {
        alert("Email already registered. Please login.");
        navigate("/login");
      } else {
        alert(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join LocalConnect today</p>

        <input name="name" placeholder="Full Name *" value={form.name} onChange={handleChange} className="auth-input" />
        <input name="email" type="email" placeholder="Email Address *" value={form.email} onChange={handleChange} className="auth-input" />
        <input name="password" type="password" placeholder="Password * (min 6 chars)" value={form.password} onChange={handleChange} className="auth-input" />
        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} className="auth-input" />
        <input name="city" placeholder="City" value={form.city} onChange={handleChange} className="auth-input" />

        {/* ✅ SECURITY QUESTION */}
        <p style={{ color: "#64748b", fontSize: "12px", margin: "8px 0 4px" }}>
          🔐 For password recovery
        </p>

        <select name="securityQuestion" value={form.securityQuestion} onChange={handleChange} className="auth-input">
          <option value="">Select a security question *</option>
          {SECURITY_QUESTIONS.map((q, i) => (
            <option key={i} value={q}>{q}</option>
          ))}
        </select>

        <input name="securityAnswer" placeholder="Your answer *" value={form.securityAnswer} onChange={handleChange} className="auth-input" />

        <button onClick={submit} className="auth-btn" disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>

        <p style={{ marginTop: "10px", color: "#94a3b8", fontSize: "14px" }}>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} style={{ color: "#38bdf8", cursor: "pointer" }}>
            Login here
          </span>
        </p>

      </div>
    </div>
  );
}

export default Signup;