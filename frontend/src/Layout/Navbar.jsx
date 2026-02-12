import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Api from "./Api";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/Navbar.css";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      const res = await Api.get("/category");
      setCategories(res.data.records || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchCategories();
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-blog">
      <div className="container">
        <Link className="navbar-brand blog-brand" to="/">
          <span className="brand-icon">📝</span> MyBlog
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/">
                   Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/posts">
                     All Posts
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/addPost">
                     Write Post
                  </Link>
                </li>

                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    id="categoryDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                     Categories
                  </a>
                  <ul
                    className="dropdown-menu"
                    aria-labelledby="categoryDropdown"
                  >
                    {categories && categories.length > 0 ? (
                      <>
                        {categories.map((cat, index) => (
                          <li key={index}>
                            <Link
                              className="dropdown-item"
                              to={`/category/${cat._id}`}
                            >
                              {cat.name}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <hr className="dropdown-divider" />
                        </li>
                      </>
                    ) : null}
                    <li>
                      <Link className="dropdown-item fw-bold" to="/addCategory">
                        ➕ Add Category
                      </Link>
                    </li>
                  </ul>
                </li>

                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#"
                    id="userDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    👤 {user.username || "User"}
                  </a>
                  <ul
                    className="dropdown-menu dropdown-menu-end"
                    aria-labelledby="userDropdown"
                  >
                    <li>
                      <Link className="dropdown-item" to="/">
                        My Dashboard
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/posts">
                        My Posts
                      </Link>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button
                        className="dropdown-item logout-btn"
                        onClick={handleLogout}
                      >
                        🚪 Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    🔐 Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link signup-link" to="/signup">
                    ✨ Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
