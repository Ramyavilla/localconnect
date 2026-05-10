import { useEffect, useState } from "react";
import axios from "axios";
import "./Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/jobs");
      setJobs(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const title = job.title?.toLowerCase() || "";
    const company = job.company?.toLowerCase() || "";
    const desc = job.description?.toLowerCase() || "";
    const loc = job.location?.toLowerCase() || "";

    const s = search.toLowerCase();
    const l = location.toLowerCase();

    return (
      (title.includes(s) || company.includes(s) || desc.includes(s)) &&
      (l === "" || loc.includes(l))
    );
  });

  return (
    <div className="jobs-page">

      <h1 className="title">Job Opportunities</h1>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="🔍 Search jobs or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="filter-input"
        />
        <input
          type="text"
          placeholder="📍 Location..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="filter-input"
        />
      </div>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading jobs...</p>
      ) : (
        <div className="jobs-grid">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <div className="job-card" key={job._id}>

                <h3>{job.title}</h3>
                <p className="company">🏢 {job.company}</p>
                <p style={{ color: "#cbd5e1", fontSize: "14px", margin: "8px 0" }}>
                  {job.description}
                </p>
                <h4 className="salary">💰 ₹{job.salary}</h4>
                <p style={{ fontSize: "13px", color: "#94a3b8" }}>
                  📍 {job.location}
                </p>
                <p style={{ fontSize: "13px", color: "#94a3b8" }}>
                  👤 Posted by: {job.user?.name}
                </p>

                <a
                  href={`https://wa.me/${job.phone}?text=Hi, I am interested in the ${job.title} job at ${job.company}`}
                  target="_blank"
                  rel="noreferrer"
                  className="apply-btn"
                >
                  📲 Apply Now via WhatsApp
                </a>

              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", color: "#94a3b8", width: "100%" }}>
              No jobs found 😢
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Jobs;