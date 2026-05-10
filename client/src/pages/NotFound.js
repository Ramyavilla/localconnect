import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div style={{
      background: "#0f172a",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "80px", margin: 0, color: "#38bdf8" }}>404</h1>
      <h2>Page Not Found</h2>
      <p style={{ color: "#94a3b8" }}>The page you are looking for does not exist.</p>
      <button
        onClick={() => navigate("/")}
        style={{
          marginTop: "20px",
          padding: "12px 24px",
          background: "linear-gradient(to right, #38bdf8, #6366f1)",
          border: "none",
          borderRadius: "8px",
          color: "white",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Go Home
      </button>
    </div>
  );
}

export default NotFound;