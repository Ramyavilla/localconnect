import { useState } from "react";
import axios from "axios";
import "./Auth.css";
import "./Sell.css";
import { useNavigate } from "react-router-dom";

function Sell() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    city: "",
    phone: ""
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const submit = async () => {
    if (!form.title || !form.price || !form.category || !image) {
      alert("Title, Price, Category and Image are required");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();
      Object.keys(form).forEach((key) => data.append(key, form[key]));
      data.append("image", image);

      await axios.post("http://localhost:5000/products", data, {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });

      alert("Product uploaded successfully!");
      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      alert(err.response?.data?.error || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sell-container">
      <div className="sell-card">

        <h2 className="auth-title">Sell Your Product</h2>
        <p className="auth-subtitle">Reach local buyers instantly</p>

        <input
          name="title"
          placeholder="Product Title *"
          value={form.title}
          onChange={handleChange}
          className="auth-input"
        />

        {/* ✅ textarea for description */}
        <textarea
          name="description"
          placeholder="Description — what makes your product special?"
          value={form.description}
          onChange={handleChange}
          className="auth-input sell-textarea"
          rows={3}
        />

        <input
          name="price"
          type="number"
          placeholder="Price (₹) *"
          value={form.price}
          onChange={handleChange}
          className="auth-input"
          min="0"
        />

        {/* ✅ Proper dropdown for category */}
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="auth-input"
        >
          <option value="">Select Category *</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothes">Clothes</option>
          <option value="Accessories">Accessories</option>
          <option value="Furniture">Furniture</option>
          <option value="Crochet">Crochet</option>
          <option value="Handmade Arts">Handmade Arts</option>
          <option value="Painting">Painting</option>
          <option value="Pottery">Pottery</option>
          <option value="Utensils">Utensils</option>
          <option value="Beauty Products">Beauty Products</option>
          <option value="Books">Books</option>
          <option value="Toys">Toys</option>
          <option value="Stationery">Stationery</option>
          <option value="Other">Other</option>
        </select>

        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          className="auth-input"
        />

        <input
          name="phone"
          placeholder="WhatsApp Number (buyers will contact you)"
          value={form.phone}
          onChange={handleChange}
          className="auth-input"
        />

        {/* IMAGE UPLOAD */}
        <label className="upload-label">
          {preview ? "Change Image" : "Upload Product Image *"}
          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            style={{ display: "none" }}
          />
        </label>

        {/* IMAGE PREVIEW */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "10px",
              marginBottom: "10px",
            }}
          />
        )}

        <button onClick={submit} className="auth-btn" disabled={loading}>
          {loading ? "Uploading..." : "Post Product"}
        </button>

      </div>
    </div>
  );
}

export default Sell;