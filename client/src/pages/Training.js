import { useEffect, useState } from "react";
import axios from "axios";
import "./Training.css";

function Training() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/training");
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredCourses = courses.filter((c) => {
    const title = c.title?.toLowerCase() || "";
    const trainer = c.trainer?.toLowerCase() || "";
    const desc = c.description?.toLowerCase() || "";
    const loc = c.location?.toLowerCase() || "";

    const s = search.toLowerCase();
    const l = location.toLowerCase();
    const isFree = !c.cost || c.cost === "" || c.cost === "0";

    return (
      (title.includes(s) || trainer.includes(s) || desc.includes(s)) &&
      (l === "" || loc.includes(l)) &&
      (!freeOnly || isFree)
    );
  });

  return (
    <div className="training-page">

      <h1 className="title">Skill Training & Courses</h1>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="🔍 Search courses or trainer..."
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
        <label className="free-toggle">
          <input
            type="checkbox"
            checked={freeOnly}
            onChange={(e) => setFreeOnly(e.target.checked)}
          />
          &nbsp; Free only
        </label>
      </div>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading courses...</p>
      ) : (
        <div className="training-grid">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((c) => (
              <div className="training-card" key={c._id}>

                <h3>{c.title}</h3>
                <p className="trainer">👤 {c.trainer || "—"}</p>
                <p style={{ color: "#cbd5e1", fontSize: "14px", margin: "8px 0" }}>
                  {c.description}
                </p>

                <p className="price">
                  💰 {c.cost && c.cost !== "" && c.cost !== "0"
                    ? `₹${c.cost}`
                    : <span style={{ color: "#22c55e" }}>Free</span>}
                </p>

                <p style={{ fontSize: "13px", color: "#94a3b8" }}>
                  ⏱ Duration: {c.duration}
                </p>
                <p style={{ fontSize: "13px", color: "#94a3b8" }}>
                  📍 {c.location}
                </p>
                <p style={{ fontSize: "13px", color: "#94a3b8" }}>
                  🏛 {c.institute || "—"}
                </p>

                <a
                  href={`https://wa.me/${c.phone}?text=Hi, I am interested in the ${c.title} training course`}
                  target="_blank"
                  rel="noreferrer"
                  className="enroll-btn"
                >
                  📲 Enroll Now via WhatsApp
                </a>

              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", color: "#94a3b8", width: "100%" }}>
              No courses found 😢
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default Training;