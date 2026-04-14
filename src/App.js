import React, { useEffect, useState } from "react";
import "./App.css";
import {
  listItems,
  createItem,
  updateItem,
  deleteItem,
} from "./api/inventoryApi";

const initialForm = {
  sku: "",
  name: "",
  quantity: "",
  price: "",
  category: "",
};

function App() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadItems = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await listItems();
      setItems(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const payload = {
      sku: form.sku,
      name: form.name,
      category: form.category,
      quantity: Number(form.quantity),
      price: Number(form.price),
    };

    try {
      if (editingId) {
        await updateItem(editingId, payload);
      } else {
        await createItem(payload);
      }
      resetForm();
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      sku: item.sku,
      name: item.name,
      quantity: String(item.quantity),
      price: String(item.price),
      category: item.category,
    });
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteItem(id);
      if (editingId === id) {
        resetForm();
      }
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="inventory-page">
      <section className="inventory-card">
        <h1>Inventory Management</h1>
        <p className="subtitle">
          Manage item stock with Express.js routing and middleware powered REST API.
        </p>

        <form className="inventory-form" onSubmit={handleSubmit}>
          <label>
            SKU
            <input
              name="sku"
              value={form.sku}
              onChange={handleChange}
              required
              placeholder="SKU-1001"
            />
          </label>

          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Wireless Mouse"
            />
          </label>

          <label>
            Category
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              placeholder="Accessories"
            />
          </label>

          <label>
            Quantity
            <input
              name="quantity"
              type="number"
              min="0"
              value={form.quantity}
              onChange={handleChange}
              required
              placeholder="50"
            />
          </label>

          <label>
            Price
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
              placeholder="19.99"
            />
          </label>

          <div className="form-actions">
            <button type="submit">{editingId ? "Update Item" : "Add Item"}</button>
            {editingId && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        {error && <p className="error">{error}</p>}
      </section>

      <section className="inventory-card">
        <h2>Items</h2>
        {loading ? (
          <p>Loading inventory...</p>
        ) : items.length === 0 ? (
          <p>No inventory items yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.sku}</td>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.quantity}</td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>
                      <button type="button" onClick={() => startEdit(item)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="danger"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
