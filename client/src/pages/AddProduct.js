import { useState } from "react";
import axios from "axios";

function AddProduct() {
  const [form, setForm] = useState({});
  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    const data = new FormData();

    Object.keys(form).forEach(key => {
      data.append(key, form[key]);
    });

    data.append("image", image);

    const token = localStorage.getItem("token");

    await axios.post("http://localhost:5000/products", data, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    alert("Product added");
  };

  return (
    <div>
      <h2>Add Product</h2>

      <input name="title" placeholder="Title" onChange={handleChange} />
      <input name="description" placeholder="Description" onChange={handleChange} />
      <input name="price" placeholder="Price" onChange={handleChange} />
      <input name="category" placeholder="Category" onChange={handleChange} />
      <input name="city" placeholder="City" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />

      <input type="file" onChange={(e) => setImage(e.target.files[0])} />

      <button onClick={submit}>Add</button>
    </div>
  );
}

export default AddProduct;