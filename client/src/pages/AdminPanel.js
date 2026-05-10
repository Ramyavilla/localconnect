import { useEffect, useState } from "react";
import axios from "axios";
import "./AdminPanel.css";

const API = "http://localhost:5000";

function AdminPanel() {
  const [stats, setStats]         = useState({});
  const [users, setUsers]         = useState([]);
  const [products, setProducts]   = useState([]);
  const [jobs, setJobs]           = useState([]);
  const [trainings, setTrainings] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading]     = useState(true);

  const token = localStorage.getItem("token");
  const config = { headers: { Authorization: "Bearer " + token } };

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [s, u, p, j, t] = await Promise.all([
        axios.get(`${API}/admin/stats`,     config),
        axios.get(`${API}/admin/users`,     config),
        axios.get(`${API}/admin/products`,  config),
        axios.get(`${API}/admin/jobs`,      config),
        axios.get(`${API}/admin/trainings`, config),
      ]);
      setStats(s.data);
      setUsers(u.data);
      setProducts(p.data);
      setJobs(j.data);
      setTrainings(t.data);
    } catch (err) {
      console.log("Admin fetch error:", err);
      alert("Failed to load admin data. Make sure you are logged in as admin.");
    } finally {
      setLoading(false);
    }
  };

  // ===== DELETE HANDLERS =====
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user permanently?")) return;
    try {
      await axios.delete(`${API}/admin/users/${id}`, config);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.error || "Delete failed");
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await axios.delete(`${API}/admin/products/${id}`, config);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      setStats((prev) => ({ ...prev, totalProducts: prev.totalProducts - 1 }));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;
    try {
      await axios.delete(`${API}/admin/jobs/${id}`, config);
      setJobs((prev) => prev.filter((j) => j._id !== id));
      setStats((prev) => ({ ...prev, totalJobs: prev.totalJobs - 1 }));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const deleteTraining = async (id) => {
    if (!window.confirm("Delete this training?")) return;
    try {
      await axios.delete(`${API}/admin/trainings/${id}`, config);
      setTrainings((prev) => prev.filter((t) => t._id !== id));
      setStats((prev) => ({ ...prev, totalTrainings: prev.totalTrainings - 1 }));
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="admin-panel">
        <p style={{ textAlign: "center", color: "#94a3b8", marginTop: "100px" }}>
          Loading admin panel...
        </p>
      </div>
    );
  }

  return (
    <div className="admin-panel">

      {/* HEADER */}
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <span className="admin-badge">ADMIN</span>
      </div>

      {/* TABS */}
      <div className="admin-tabs">
        {["overview", "users", "products", "jobs", "trainings"].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "overview"   && "Overview"}
            {tab === "users"      && `Users (${users.length})`}
            {tab === "products"   && `Products (${products.length})`}
            {tab === "jobs"       && `Jobs (${jobs.length})`}
            {tab === "trainings"  && `Trainings (${trainings.length})`}
          </button>
        ))}
      </div>

      {/* ===== OVERVIEW TAB ===== */}
      {activeTab === "overview" && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-number">{stats.totalUsers || 0}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🛒</div>
              <div className="stat-number">{stats.totalProducts || 0}</div>
              <div className="stat-label">Total Products</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💼</div>
              <div className="stat-number">{stats.totalJobs || 0}</div>
              <div className="stat-label">Total Jobs</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎓</div>
              <div className="stat-number">{stats.totalTrainings || 0}</div>
              <div className="stat-label">Total Trainings</div>
            </div>
          </div>

          {/* Recent users preview */}
          <div className="admin-section">
            <h2>Recent Users</h2>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>City</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.slice(0, 5).map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td style={{ color: "#94a3b8" }}>{u.email}</td>
                    <td style={{ color: "#94a3b8" }}>{u.city || "—"}</td>
                    <td>
                      <span className={u.role === "admin" ? "role-admin" : "role-user"}>
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* ===== USERS TAB ===== */}
      {activeTab === "users" && (
        <div className="admin-section">
          <h2>All Users</h2>
          {users.length === 0 ? (
            <p className="admin-empty">No users found</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>City</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td style={{ color: "#94a3b8" }}>{u.email}</td>
                    <td style={{ color: "#94a3b8" }}>{u.phone || "—"}</td>
                    <td style={{ color: "#94a3b8" }}>{u.city || "—"}</td>
                    <td>
                      <span className={u.role === "admin" ? "role-admin" : "role-user"}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      {u.role !== "admin" && (
                        <button className="del-btn" onClick={() => deleteUser(u._id)}>
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ===== PRODUCTS TAB ===== */}
      {activeTab === "products" && (
        <div className="admin-section">
          <h2>All Products</h2>
          {products.length === 0 ? (
            <p className="admin-empty">No products found</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>City</th>
                  <th>Seller</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td>
                      <img
                        src={`${API}/${p.image}`}
                        alt={p.title}
                        className="admin-thumb"
                        onError={(e) => { e.target.style.display = "none"; }}
                      />
                    </td>
                    <td>{p.title}</td>
                    <td style={{ color: "#22c55e" }}>₹{p.price}</td>
                    <td style={{ color: "#94a3b8" }}>{p.category}</td>
                    <td style={{ color: "#94a3b8" }}>{p.city}</td>
                    <td style={{ color: "#38bdf8" }}>{p.user?.name}</td>
                    <td>
                      <button className="del-btn" onClick={() => deleteProduct(p._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ===== JOBS TAB ===== */}
      {activeTab === "jobs" && (
        <div className="admin-section">
          <h2>All Jobs</h2>
          {jobs.length === 0 ? (
            <p className="admin-empty">No jobs found</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Company</th>
                  <th>Salary</th>
                  <th>Location</th>
                  <th>Posted By</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j._id}>
                    <td>{j.title}</td>
                    <td style={{ color: "#38bdf8" }}>{j.company}</td>
                    <td style={{ color: "#22c55e" }}>₹{j.salary}</td>
                    <td style={{ color: "#94a3b8" }}>{j.location}</td>
                    <td style={{ color: "#94a3b8" }}>{j.user?.name}</td>
                    <td>
                      <button className="del-btn" onClick={() => deleteJob(j._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* ===== TRAININGS TAB ===== */}
      {activeTab === "trainings" && (
        <div className="admin-section">
          <h2>All Trainings</h2>
          {trainings.length === 0 ? (
            <p className="admin-empty">No trainings found</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Trainer</th>
                  <th>Cost</th>
                  <th>Duration</th>
                  <th>Location</th>
                  <th>Posted By</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {trainings.map((t) => (
                  <tr key={t._id}>
                    <td>{t.title}</td>
                    <td style={{ color: "#38bdf8" }}>{t.trainer || "—"}</td>
                    <td style={{ color: "#22c55e" }}>
                      {t.cost && t.cost !== "" ? `₹${t.cost}` : "Free"}
                    </td>
                    <td style={{ color: "#94a3b8" }}>{t.duration}</td>
                    <td style={{ color: "#94a3b8" }}>{t.location}</td>
                    <td style={{ color: "#94a3b8" }}>{t.user?.name}</td>
                    <td>
                      <button className="del-btn" onClick={() => deleteTraining(t._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

    </div>
  );
}

export default AdminPanel;