import { useState } from "react";
import axios from "axios";
import "./Auth.css";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  // step 1 = enter email
  // step 2 = answer security question
  // step 3 = success
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState("");
  const [securityQuestion, setSecurityQuestion] = useState("");
  const [securityAnswer, setSecurityAnswer] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ==============================
  // STEP 1 — Find account by email
  // ==============================
  const handleStep1 = async () => {
    if (!email) {
      alert("Please enter your email address");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/auth/forgot/question",
        { email }
      );

      // Backend returns the security question for this email
      setSecurityQuestion(res.data.securityQuestion);
      setStep(2);

    } catch (err) {
      const msg = err.response?.data?.message || "Email not found";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // STEP 2 — Verify answer + reset
  // ==============================
  const handleStep2 = async () => {
    if (!securityAnswer) {
      alert("Please enter your answer");
      return;
    }
    if (!newPassword || !confirmPassword) {
      alert("Please enter and confirm your new password");
      return;
    }
    if (newPassword.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/auth/forgot/reset", {
        email,
        securityAnswer,
        newPassword,
      });

      setStep(3);

    } catch (err) {
      const msg = err.response?.data?.message || "Reset failed. Please try again.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* ========== STEP 1 ========== */}
        {step === 1 && (
          <>
            <h2 className="auth-title">Forgot Password</h2>
            <p className="auth-subtitle">Enter your registered email address</p>

            <input
              type="email"
              placeholder="Your email address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="auth-input"
            />

            <button onClick={handleStep1} className="auth-btn" disabled={loading}>
              {loading ? "Searching..." : "Find My Account"}
            </button>

            <p style={{ marginTop: "12px", color: "#94a3b8", fontSize: "14px" }}>
              Remember your password?{" "}
              <span
                onClick={() => navigate("/login")}
                style={{ color: "#38bdf8", cursor: "pointer" }}
              >
                Login here
              </span>
            </p>
          </>
        )}

        {/* ========== STEP 2 ========== */}
        {step === 2 && (
          <>
            <h2 className="auth-title">Security Check</h2>
            <p className="auth-subtitle">Answer your security question to reset password</p>

            {/* Show the question */}
            <div style={{
              background: "#0f172a",
              border: "1px solid #334155",
              borderRadius: "8px",
              padding: "14px",
              marginBottom: "14px",
              color: "#38bdf8",
              fontSize: "14px",
              lineHeight: "1.5"
            }}>
              ❓ {securityQuestion}
            </div>

            <input
              type="text"
              placeholder="Your answer *"
              value={securityAnswer}
              onChange={(e) => setSecurityAnswer(e.target.value)}
              className="auth-input"
            />

            <input
              type="password"
              placeholder="New Password * (min 6 chars)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="auth-input"
            />

            <input
              type="password"
              placeholder="Confirm New Password *"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="auth-input"
            />

            <button onClick={handleStep2} className="auth-btn" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>

            <p
              onClick={() => setStep(1)}
              style={{ marginTop: "12px", color: "#38bdf8", fontSize: "13px", cursor: "pointer" }}
            >
              ← Back
            </p>
          </>
        )}

        {/* ========== STEP 3 — SUCCESS ========== */}
        {step === 3 && (
          <>
            <div style={{ textAlign: "center", padding: "10px 0" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
              <h2 className="auth-title">Password Reset!</h2>
              <p className="auth-subtitle" style={{ marginBottom: "24px" }}>
                Your password has been changed successfully.
                Please login with your new password.
              </p>
              <button
                onClick={() => navigate("/login")}
                className="auth-btn"
              >
                Go to Login
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default ForgotPassword;