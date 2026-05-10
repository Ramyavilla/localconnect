import { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔥 FILTER STATES
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 FILTER LOGIC (FIXED)
  const filteredProducts = products.filter((p) => {
    const title = p.title?.toLowerCase() || "";
    const description = p.description?.toLowerCase() || "";
    const cat = p.category?.toLowerCase() || "";
    const cityVal = p.city?.toLowerCase() || "";

    const searchValue = search.toLowerCase();
    const categoryValue = category.toLowerCase();
    const citySearch = city.toLowerCase();

    return (
      // 🔍 SEARCH
      (title.includes(searchValue) || description.includes(searchValue)) &&

      // 🏷 CATEGORY
      (categoryValue === "" || cat === categoryValue) &&

      // 📍 CITY
      (citySearch === "" || cityVal.includes(citySearch))
    );
  });

  return (
    <div className="home">

      <h1 className="title">LocalConnect Marketplace</h1>

      {/* 🔥 FILTER BAR */}
      <div className="filter-bar">

        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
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
        </select>

        <input
          type="text"
          placeholder="📍 City..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

      </div>

      {/* 🔥 LOADING */}
      {loading ? (
        <h2 style={{ textAlign: "center" }}>Loading...</h2>
      ) : (
        <div className="product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <div
                className="product-card"
                key={p._id}
                onClick={() => navigate(`/product/${p._id}`)}
              >

                <img
                  src={`http://localhost:5000/${p.image}`}
                  alt={p.title}
                  className="product-img"
                />

                <div className="card-body">

                  <h3>{p.title}</h3>
                  <p className="desc">{p.description}</p>

                  <p className="price">₹{p.price}</p>

                  <div className="details">
                    <p><b>Seller:</b> {p.user?.name}</p>
                    <p><b>City:</b> {p.city}</p>
                  </div>

                  {/* 🔥 STOP CLICK PROPAGATION */}
                  <a
                    href={`https://wa.me/${p.phone}?text=Hi, I am interested in ${p.title}`}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-btn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Contact Seller
                  </a>

                </div>

              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", width: "100%" }}>
              No products found 😢
            </p>
          )}

        </div>
      )}
    </div>
  );
}

export default Home;