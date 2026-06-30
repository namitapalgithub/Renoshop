import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserShield,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [showPassword, setShowPassword] =
    useState(false);
  const [loading, setLoading] =
    useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] =
    useState(false);

  useEffect(() => {
    const isAdmin =
      localStorage.getItem("isAdmin");

    if (isAdmin === "true") {
      navigate("/admin");
    }

    const savedEmail =
      localStorage.getItem("adminEmail");

    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, [navigate]);

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    setTimeout(() => {
      if (
        email === "admin@gmail.com" &&
        password === "123456"
      ) {
        localStorage.setItem(
          "isAdmin",
          "true"
        );

        if (rememberMe) {
          localStorage.setItem(
            "adminEmail",
            email
          );
        } else {
          localStorage.removeItem(
            "adminEmail"
          );
        }

        navigate("/admin");
      } else {
        setError(
          "Invalid email or password"
        );
      }

      setLoading(false);
    }, 1000);
  };

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #667eea, #764ba2)",
      }}
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "420px",
          borderRadius: "20px",
        }}
      >
        <div className="card-body p-4">
          {/* Header */}
          <div className="text-center mb-4">
            <FaUserShield
              size={60}
              className="text-primary"
            />

            <h2 className="mt-3 fw-bold">
              Admin Login
            </h2>

           

           
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Password
              </label>

              <div className="input-group">
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  className="form-control"
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                  required
                />

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me + Forgot Password */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={rememberMe}
                  onChange={() =>
                    setRememberMe(
                      !rememberMe
                    )
                  }
                />

                <label className="form-check-label">
                  Remember Me
                </label>
              </div>

              <span
                className="text-primary"
                style={{
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Forgot Password?
              </span>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Logging In...
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>

          

         
         
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;