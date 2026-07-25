import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: ""
  });

  const token = localStorage.getItem("token");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/products",
        form,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      alert("Product Added Successfully");

      setForm({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
      });

      fetchProducts();
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>E-Commerce Dashboard</h1>

      <h3>Add Product</h3>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <br /><br />

      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <br /><br />

      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />
      <br /><br />

      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
      />
      <br /><br />

      <input
        name="stock"
        placeholder="Stock"
        value={form.stock}
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={addProduct}>Add Product</button>

      <hr />

      <h2>Products</h2>

      {products.length === 0 ? (
        <p>No Products Found</p>
      ) : (
        products.map((product) => (
          <div
            key={product._id}
            style={{
              border: "1px solid black",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>Price: ₹{product.price}</p>
            <p>Category: {product.category}</p>
            <p>Stock: {product.stock}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;