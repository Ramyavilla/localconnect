import { useState } from "react";
import axios from "axios";
import "./Auth.css";
import { useNavigate } from "react-router-dom";

function PostTraining() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    trainer: "",
    institute: "",
    cost: "",
    duration: "",
    location: "",
    phone: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!form.title || !form.trainer || !form.duration || !form.location) {
      alert("Title, Trainer, Duration and Location are required");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      await axios.post("http://localhost:5000/training", form, {
        headers: { Authorization: "Bearer " + token }
      });

      alert("Training added successfully!");
      navigate("/training");

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.error || "Error adding training");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2 className="auth-title">Add Training Course</h2>
        <p className="auth-subtitle">Share your skills with others</p>

        <input
          name="title"
          placeholder="Course Title *"
          value={form.title}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="trainer"
          placeholder="Trainer Name *"
          value={form.trainer}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="institute"
          placeholder="Institute / Organization"
          value={form.institute}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="cost"
          placeholder="Cost in ₹ (leave empty if Free)"
          value={form.cost}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="duration"
          placeholder="Duration * (e.g., 3 months, 2 weeks)"
          value={form.duration}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="location"
          placeholder="Location * (City or Online)"
          value={form.location}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="phone"
          placeholder="WhatsApp Contact Number"
          value={form.phone}
          onChange={handleChange}
          className="auth-input"
        />

        {/* ✅ textarea for description */}
        <textarea
          name="description"
          placeholder="Course Description — what will students learn?"
          value={form.description}
          onChange={handleChange}
          className="auth-input"
          rows={3}
          style={{ resize: "vertical", fontFamily: "Poppins, sans-serif" }}
        />

        <button onClick={submit} className="auth-btn" disabled={loading}>
          {loading ? "Posting..." : "Add Course"}
        </button>

      </div>
    </div>
  );
}

export default PostTraining;