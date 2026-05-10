import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="details-page"> {/* ✅ FIXED: was details-container */}
        <h2 style={{ textAlign: "center" }}>Loading product...</h2>
      </div>
    );
  }

  return (
    <div className="details-page"> {/* ✅ FIXED: was details-container */}

      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back
      </button>

      <div className="details-card">

        <img
          src={
            product.image
              ? `http://localhost:5000/${product.image}`
              : "/no-image.png"
          }
          alt={product.title}
          onError={(e) => { e.target.src = "/no-image.png"; }}
        />

        <div className="info">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <h3 className="price">₹{product.price}</h3>
          <p><b>Category:</b> {product.category}</p>
          <p><b>City:</b> {product.city}</p>
          <p><b>Seller:</b> {product.user?.name}</p>
          <p><b>Phone:</b> {product.phone}</p>

          <a
            href={`https://wa.me/91${product.phone}?text=${encodeURIComponent(
              "Hi, I am interested in " + product.title
            )}`}
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            📲 Contact Seller on WhatsApp
          </a>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;