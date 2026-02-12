import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Api from "../Layout/Api";
import "../styles/Dashboard.css";

export default function Category() {
  const [categories, setCategories] = useState([]);
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState("posts");

  async function fetchCategories() {
    try {
      const res = await Api.get("/category");
      setCategories(res.data.records || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  }

  async function fetchPosts() {
    try {
      const res = await Api.get("/post");
      setPosts(res.data.records || []);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  }

  async function deleteCategory(id) {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        await Api.delete(`/category/${id}`);
        fetchCategories();
      } catch (err) {
        console.error("Error deleting category:", err);
      }
    }
  }

  async function deletePost(id) {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await Api.delete(`/post/${id}`);
        fetchPosts();
      } catch (err) {
        console.error("Error deleting post:", err);
      }
    }
  }

  useEffect(() => {
    fetchCategories();
    fetchPosts();
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-number">{posts.length}</div>
          <div className="stat-label">Total Posts</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{categories.length}</div>
          <div className="stat-label">Categories</div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={`tab-button ${activeTab === "posts" ? "active" : ""}`}
          onClick={() => setActiveTab("posts")}
        >
          📰 Blog Posts
        </button>
        <button
          className={`tab-button ${activeTab === "categories" ? "active" : ""}`}
          onClick={() => setActiveTab("categories")}
        >
          📂 Categories
        </button>
      </div>

      {activeTab === "posts" && (
        <div className="tab-content">
          <div className="content-header">
            <h2>Your Blog Posts</h2>
            <NavLink className="btn btn-primary" to="/addPost">
              + Write New Post
            </NavLink>
          </div>

          {posts && posts.length > 0 ? (
            <div className="posts-table">
              <div className="table-header">
                <div className="col-title">Title</div>
                <div className="col-category">Category</div>
                <div className="col-date">Published</div>
                <div className="col-actions">Actions</div>
              </div>
              {posts.map((post, index) => (
                <div key={index} className="table-row">
                  <div className="col-title">{post.post_title}</div>
                  <div className="col-category">
                    <span className="badge badge-primary">
                      {post.category?.name || "Uncategorized"}
                    </span>
                  </div>
                  <div className="col-date">{post.publish_date}</div>
                  <div className="col-actions">
                    <NavLink
                      className="btn btn-info btn-sm"
                      to={`/addPost/${post._id}`}
                    >
                      Edit
                    </NavLink>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deletePost(post._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>
                No posts yet.{" "}
                <NavLink to="/addPost">Create your first blog post</NavLink>
              </p>
            </div>
          )}
        </div>
      )}

      {activeTab === "categories" && (
        <div className="tab-content">
          <div className="content-header">
            <h2>Blog Categories</h2>
            <NavLink className="btn btn-primary" to="/addCategory">
              + Create Category
            </NavLink>
          </div>

          {categories && categories.length > 0 ? (
            <div className="categories-grid">
              {categories.map((cat, index) => (
                <div key={index} className="category-card">
                  <h3>{cat.name}</h3>
                  <p className="category-meta">
                    Created: {new Date(cat.createdAt).toLocaleDateString()}
                  </p>
                  <div className="category-actions">
                    <NavLink
                      className="btn btn-info btn-sm"
                      to={`/addCategory/${cat._id}`}
                    >
                      Edit
                    </NavLink>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteCategory(cat._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>
                No categories yet.{" "}
                <NavLink to="/addCategory">Create your first category</NavLink>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
