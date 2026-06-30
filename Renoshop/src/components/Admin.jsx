import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] =
    useState("");

  const [formData, setFormData] =
    useState({
      name: "",
      brand: "",
      price: "",
      image: "",
      category: "",
    });

  const orders =
    JSON.parse(localStorage.getItem("orders")) ||
    [];

  useEffect(() => {
    const storedProducts =
      JSON.parse(
        localStorage.getItem("adminProducts")
      ) || [];

    setProducts(storedProducts);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "adminProducts",
      JSON.stringify(products)
    );
  }, [products]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setProducts(
        products.map((product) =>
          product.id === editId
            ? {
                ...product,
                ...formData,
                price: Number(
                  formData.price
                ),
              }
            : product
        )
      );

      setEditId(null);
    } else {
      const newProduct = {
        id: Date.now(),
        ...formData,
        price: Number(formData.price),
      };

      setProducts([
        ...products,
        newProduct,
      ]);
    }

    setFormData({
      name: "",
      brand: "",
      price: "",
      image: "",
      category: "",
    });
  };

  const handleEdit = (product) => {
    setEditId(product.id);

    setFormData({
      name: product.name,
      brand: product.brand,
      price: product.price,
      image: product.image,
      category: product.category,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this product?"
      );

    if (confirmDelete) {
      setProducts(
        products.filter(
          (product) => product.id !== id
        )
      );
    }
  };

  const filteredProducts =
    products.filter(
      (product) =>
        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        product.brand
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          ) ||
        product.category
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )
    );

  const totalRevenue =
    orders.reduce(
      (sum, order) =>
        sum +
        Number(order.total || 0),
      0
    );

  return (
    <div className="container my-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">
            Admin Dashboard
          </h2>

          <p className="text-muted">
            Welcome Back Admin 👋
          </p>
        </div>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="row mb-5">
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h5>Total Products</h5>
              <h2>{products.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h5>Total Orders</h5>
              <h2>{orders.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card shadow-sm text-center">
            <div className="card-body">
              <h5>Total Revenue</h5>
              <h2>
                $
                {totalRevenue.toFixed(
                  2
                )}
              </h2>
            </div>
          </div>
        </div>
      </div>

      {/* Product Form */}
      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <h4 className="mb-4">
            {editId
              ? "Edit Product"
              : "Add Product"}
          </h4>

          <form
            onSubmit={handleSubmit}
          >
            <div className="row">
              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={
                    handleChange
                  }
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <input
                  type="text"
                  name="brand"
                  className="form-control"
                  placeholder="Brand"
                  value={formData.brand}
                  onChange={
                    handleChange
                  }
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <input
                  type="number"
                  name="price"
                  className="form-control"
                  placeholder="Price"
                  value={formData.price}
                  onChange={
                    handleChange
                  }
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <input
                  type="text"
                  name="category"
                  className="form-control"
                  placeholder="Category"
                  value={
                    formData.category
                  }
                  onChange={
                    handleChange
                  }
                  required
                />
              </div>

              <div className="col-md-4 mb-3">
                <input
                  type="text"
                  name="image"
                  className="form-control"
                  placeholder="Image URL"
                  value={formData.image}
                  onChange={
                    handleChange
                  }
                  required
                />
              </div>
            </div>

            {formData.image && (
              <div className="mb-3">
                <img
                  src={formData.image}
                  alt="Preview"
                  width="120"
                  height="120"
                  className="rounded border"
                  style={{
                    objectFit:
                      "cover",
                  }}
                />
              </div>
            )}

            <button
              className="btn btn-success"
              type="submit"
            >
              {editId
                ? "Update Product"
                : "Add Product"}
            </button>
          </form>
        </div>
      </div>

      {/* Product List */}
      <div className="card shadow-sm mb-5">
        <div className="card-body">
          <h4 className="mb-3">
            Product Management
          </h4>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
          />

          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead className="table-dark">
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.length ===
                0 ? (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center"
                    >
                      No Products Found
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map(
                    (product) => (
                      <tr
                        key={
                          product.id
                        }
                      >
                        <td>
                          <img
                            src={
                              product.image
                            }
                            alt={
                              product.name
                            }
                            width="60"
                            height="60"
                            className="rounded"
                            style={{
                              objectFit:
                                "cover",
                            }}
                          />
                        </td>

                        <td>
                          {
                            product.name
                          }
                        </td>

                        <td>
                          {
                            product.brand
                          }
                        </td>

                        <td>
                          $
                          {
                            product.price
                          }
                        </td>

                        <td>
                          {
                            product.category
                          }
                        </td>

                        <td>
                          <button
                            className="btn btn-warning btn-sm me-2"
                            onClick={() =>
                              handleEdit(
                                product
                              )
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              handleDelete(
                                product.id
                              )
                            }
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    )
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Orders */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="mb-3">
            Recent Orders
          </h4>

          {orders.length === 0 ? (
            <p>No Orders Found</p>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="card mb-3"
              >
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6>
                        Order ID #
                        {
                          order.id
                        }
                      </h6>

                      <p className="mb-1">
                        Customer:
                        {" "}
                        {order
                          .customer
                          ?.name ||
                          "N/A"}
                      </p>

                      <p className="mb-0">
                        Total: $
                        {
                          order.total
                        }
                      </p>
                    </div>

                    <span className="badge bg-success">
                      Paid
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;