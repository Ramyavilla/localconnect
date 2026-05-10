import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product._id}`)}
      style={{ cursor: "pointer" }}
    >
      <img
        src={`http://localhost:5000/${product.image}`}
        alt={product.title}
        className="product-img"
        onError={(e) => { e.target.src = "/no-image.png"; }}
      />

      <div className="card-body">
        <h3>{product.title}</h3>
        <p className="desc">{product.description}</p>
        <p className="price">₹{product.price}</p>

        <div className="details">
          <p><b>Seller:</b> {product.user?.name}</p>
          <p><b>City:</b> {product.city}</p>
        </div>

        <a
          href={`https://wa.me/${product.phone}?text=Hi, I am interested in ${product.title}`}
          target="_blank"
          rel="noreferrer"
          className="contact-btn"
          onClick={(e) => e.stopPropagation()}
        >
          Contact Seller
        </a>
      </div>
    </div>
  );
}

export default ProductCard;