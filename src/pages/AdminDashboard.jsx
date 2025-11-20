import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, deleteProduct } from "../utils/auth";
import ProductForm from "./ProductForm";
import "./admin.css";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    setProducts(getProducts());
  }, []);

  const refresh = () => {
    setProducts(getProducts());
    setEditing(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id);
      refresh();
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(price);
  };

  return (
    <div className="admin-container">
      {/* Header Section */}
      <header className="admin-header">
        <div className="header-content">
          <h2>Admin Dashboard</h2>
          <span className="subtitle">Manage your store inventory</span>
        </div>
        <Link to="/" className="btn btn-secondary">
          View Store
        </Link>
      </header>

      {/* Main Content Grid */}
      <main className="admin-grid">
        
        {/* Left Column: Form */}
        <section className="admin-section form-section">
          <div className="card">
            <div className="card-header">
              <h3>{editing ? "Edit Product" : "Add New Product"}</h3>
            </div>
            <div className="card-body">
              <ProductForm
                product={editing}
                onSaved={refresh}
                onCancel={() => setEditing(null)}
              />
            </div>
          </div>
        </section>

        {/* Right Column: Product List */}
        <section className="admin-section list-section">
          <div className="card">
            <div className="card-header">
              <h3>Current Inventory ({products.length})</h3>
            </div>
            
            <div className="table-wrapper">
              {products.length === 0 ? (
                <div className="empty-state">
                  <p>No products found. Add your first product on the left.</p>
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div className="product-name">{p.name}</div>
                          <div className="product-desc">{p.desc}</div>
                        </td>
                        <td>
                          <span className="badge">{p.category}</span>
                        </td>
                        <td className="price">{formatPrice(p.price)}</td>
                        <td className="actions-cell">
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => setEditing(p)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(p.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}