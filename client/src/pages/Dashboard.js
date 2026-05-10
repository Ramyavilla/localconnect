import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [trainings, setTrainings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          alert("Please login first");
          return;
        }

        const config = {
          headers: { Authorization: "Bearer " + token }
        };

        const [p, j, t] = await Promise.all([
          axios.get("http://localhost:5000/products/my", config),
          axios.get("http://localhost:5000/jobs/my", config),
          axios.get("http://localhost:5000/training/my", config),
        ]);

        setProducts(p.data);
        setJobs(j.data);
        setTrainings(t.data);

      } catch (err) {
        console.log("Dashboard error:", err);
        alert("Failed to load dashboard data");
      }
    };

    fetchData();
  }, []);

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/products/${id}`, {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") }
      });
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.log(err);
      alert("Failed to delete product");
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;
    try {
      await axios.delete(`http://localhost:5000/jobs/${id}`, {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") }
      });
      setJobs((prev) => prev.filter((j) => j._id !== id));
    } catch (err) {
      console.log(err);
      alert("Failed to delete job");
    }
  };

  const deleteTraining = async (id) => {
    if (!window.confirm("Delete this training?")) return;
    try {
      await axios.delete(`http://localhost:5000/training/${id}`, {
        headers: { Authorization: "Bearer " + localStorage.getItem("token") }
      });
      setTrainings((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.log(err);
      alert("Failed to delete training");
    }
  };

  return (
    <div className="dashboard">
      <h1>My Dashboard</h1>

      {/* ===== PRODUCTS ===== */}
      <h2>🛒 My Products ({products.length})</h2>
      <div className="grid">
        {products.length > 0 ? (
          products.map((p) => (
            <div className="card" key={p._id}>
              {/* ✅ FIXED: now shows product image */}
              <img
                src={`http://localhost:5000/${p.image}`}
                alt={p.title}
                className="dash-img"
                onError={(e) => { e.target.style.display = "none"; }}
              />
              <h3>{p.title}</h3>
              <p className="price">₹{p.price}</p>
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>{p.city}</p>
              <button className="delete-btn" onClick={() => deleteProduct(p._id)}>
                🗑 Delete
              </button>
            </div>
          ))
        ) : (
          <p style={{ color: "#94a3b8" }}>No products yet. <a href="/sell" style={{ color: "#38bdf8" }}>Add one →</a></p>
        )}
      </div>

      {/* ===== JOBS ===== */}
      <h2>💼 My Jobs ({jobs.length})</h2>
      <div className="grid">
        {jobs.length > 0 ? (
          jobs.map((j) => (
            <div className="card" key={j._id}>
              <h3>{j.title}</h3>
              <p style={{ color: "#38bdf8", fontWeight: "bold" }}>{j.company}</p>
              <p style={{ color: "#22c55e" }}>₹{j.salary}</p>
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>{j.location}</p>
              <button className="delete-btn" onClick={() => deleteJob(j._id)}>
                🗑 Delete
              </button>
            </div>
          ))
        ) : (
          <p style={{ color: "#94a3b8" }}>No jobs posted yet. <a href="/post-job" style={{ color: "#38bdf8" }}>Post one →</a></p>
        )}
      </div>

      {/* ===== TRAININGS ===== */}
      <h2>🎓 My Trainings ({trainings.length})</h2>
      <div className="grid">
        {trainings.length > 0 ? (
          trainings.map((t) => (
            <div className="card" key={t._id}>
              <h3>{t.title}</h3>
              {/* ✅ FIXED: was t.trainer but field was missing from model */}
              <p style={{ color: "#38bdf8", fontWeight: "bold" }}>{t.trainer || "—"}</p>
              <p style={{ color: "#22c55e" }}>
                {t.cost && t.cost !== "" ? `₹${t.cost}` : "Free"}
              </p>
              <p style={{ color: "#94a3b8", fontSize: "13px" }}>{t.duration} · {t.location}</p>
              <button className="delete-btn" onClick={() => deleteTraining(t._id)}>
                🗑 Delete
              </button>
            </div>
          ))
        ) : (
          <p style={{ color: "#94a3b8" }}>No trainings yet. <a href="/post-training" style={{ color: "#38bdf8" }}>Add one →</a></p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;