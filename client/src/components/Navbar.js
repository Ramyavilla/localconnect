import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

// ✅ Decode role from JWT without extra library
function getRole() {
  try {
    const token = localStorage.getItem("token");
    if (!token) return null;
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role;
  } catch {
    return null;
  }
}

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = getRole();

  const logout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="nav">
      <h2 className="logo" onClick={() => navigate("/")}>
        LocalConnect
      </h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/training">Training</Link>

        {token ? (
          <>
            <Link to="/sell">Sell</Link>
            <Link to="/post-job">Post Job</Link>
            <Link to="/post-training">Add Course</Link>
            <Link to="/dashboard">Dashboard</Link>

            {/* ✅ Admin link — only visible to admins */}
            {role === "admin" && (
              <Link
                to="/admin"
                style={{
                  color: "#f59e0b",
                  fontWeight: "bold",
                  border: "1px solid #f59e0b",
                  padding: "4px 10px",
                  borderRadius: "6px",
                }}
              >
                Admin
              </Link>
            )}

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;