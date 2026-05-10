import { useState } from "react";
import axios from "axios";
import "./Auth.css";
import { useNavigate } from "react-router-dom";

function PostJob() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    salary: "",
    company: "",
    location: "",
    phone: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!form.title || !form.company || !form.location) {
      alert("Title, Company and Location are required");
      return;
    }

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/jobs", form, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token")
        }
      });

      alert("Job posted successfully!");
      navigate("/jobs");

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.error || "Error posting job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h2 className="auth-title">Post a Job</h2>
        <p className="auth-subtitle">Find the right candidate locally</p>

        <input
          name="title"
          placeholder="Job Title *"
          value={form.title}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="company"
          placeholder="Company Name *"
          value={form.company}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="salary"
          placeholder="Salary (e.g., ₹15,000/month)"
          value={form.salary}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="location"
          placeholder="Job Location *"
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
          placeholder="Job Description — responsibilities, requirements..."
          value={form.description}
          onChange={handleChange}
          className="auth-input"
          rows={3}
          style={{ resize: "vertical", fontFamily: "Poppins, sans-serif" }}
        />

        <button onClick={submit} className="auth-btn" disabled={loading}>
          {loading ? "Posting..." : "Post Job"}
        </button>

      </div>
    </div>
  );
}

export default PostJob;