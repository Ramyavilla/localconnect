import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./Landing.css";

function Landing() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ products: 0, jobs: 0, trainings: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [p, j, t] = await Promise.all([
          axios.get("http://localhost:5000/products"),
          axios.get("http://localhost:5000/jobs"),
          axios.get("http://localhost:5000/training"),
        ]);
        setStats({
          products: p.data.length,
          jobs: j.data.length,
          trainings: t.data.length,
        });
      } catch (err) {
        console.log(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="landing">

      {/* HERO */}
      <div className="hero">
        <h1>LocalConnect</h1>
        <p>Buy • Sell • Work • Learn — All in One Platform</p>
        <div className="hero-btns">
          <button className="hero-btn" onClick={() => navigate("/products")}>
            Browse Products
          </button>
          <button
            className="hero-btn-outline"
            onClick={() => navigate("/signup")}
          >
            Join Free
          </button>
        </div>
      </div>

      {/* LIVE STATS */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-num">{stats.products}+</span>
          <span className="stat-label">Products Listed</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-num">{stats.jobs}+</span>
          <span className="stat-label">Job Opportunities</span>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <span className="stat-num">{stats.trainings}+</span>
          <span className="stat-label">Training Courses</span>
        </div>
      </div>

      {/* FEATURE CARDS */}
      <div className="landing-grid">
        <div className="landing-card" onClick={() => navigate("/products")}>
          <div className="card-icon">🛒</div>
          <h2>Products</h2>
          <p>Buy and sell handmade, local, and unique products in your community</p>
          <span className="card-link">Browse Products →</span>
        </div>

        <div className="landing-card" onClick={() => navigate("/jobs")}>
          <div className="card-icon">💼</div>
          <h2>Jobs</h2>
          <p>Find local job opportunities or post openings at your company</p>
          <span className="card-link">Find Jobs →</span>
        </div>

        <div className="landing-card" onClick={() => navigate("/training")}>
          <div className="card-icon">🎓</div>
          <h2>Training</h2>
          <p>Learn new skills, enroll in local courses and grow your career</p>
          <span className="card-link">Explore Courses →</span>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="how-section">
        <h2>How it works</h2>
        <div className="how-grid">
          <div className="how-step">
            <div className="step-num">1</div>
            <h3>Create Account</h3>
            <p>Sign up for free in seconds</p>
          </div>
          <div className="how-step">
            <div className="step-num">2</div>
            <h3>Post Listing</h3>
            <p>Add your product, job, or course</p>
          </div>
          <div className="how-step">
            <div className="step-num">3</div>
            <h3>Connect</h3>
            <p>Buyers contact you via WhatsApp</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Landing;