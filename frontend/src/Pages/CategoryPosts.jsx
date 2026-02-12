import React, { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import Api from "../Layout/Api";
import "../styles/CategoryPosts.css";

export default function CategoryPosts() {
  const { categoryId } = useParams();
  const [posts, setPosts] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoading(true);

        // Fetch category details
        const catRes = await Api.get("/category");
        const categories = catRes.data.records || [];
        const currentCategory = categories.find(
          (cat) => cat._id === categoryId,
        );

        if (currentCategory) {
          setCategoryName(currentCategory.name);
        }

        // Fetch all posts and filter by category
        const postsRes = await Api.get("/post");
        const allPosts = postsRes.data.records || [];
        const categoryPosts = allPosts.filter(
          (post) => post.category?._id === categoryId,
        );

        setPosts(categoryPosts);
      } catch (err) {
        console.error("Error fetching category posts:", err);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    if (categoryId) {
      fetchCategoryData();
    }
  }, [categoryId]);

  const deletePost = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await Api.delete(`/post/${id}`);
        setPosts(posts.filter((post) => post._id !== id));
      } catch (err) {
        console.error("Error deleting post:", err);
      }
    }
  };

  if (loading) {
    return (
      <div className="category-posts-container">
        <div className="loading-posts">Loading posts...</div>
      </div>
    );
  }

  return (
    <div className="category-posts-container">
      <div className="category-posts-header">
        <NavLink to="/" className="back-button">
          Back to Dashboard
        </NavLink>
        <div className="category-header">
          <h1>📂 {categoryName || "Category"}</h1>
          <div className="category-meta">
            <div className="category-meta-item">
              <strong>{posts.length}</strong> post
              {posts.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
        <NavLink className="btn btn-primary btn-lg" to="/addPost">
          + Write New Post
        </NavLink>
      </div>

      <div className="category-posts-grid">
        {posts && posts.length > 0 ? (
          posts.map((post, index) => (
            <div key={index} className="category-post-card">
              <div className="post-header">
                <h3>{post.post_title}</h3>
                <div className="post-author-info">
                  {post.author && <span>by {post.author}</span>}
                </div>
              </div>
              <div className="post-body">
                <div className="post-meta-info">
                  <span className="post-date">📅 {post.publish_date}</span>
                  <span className="post-category">
                    {post.category?.name || "Uncategorized"}
                  </span>
                </div>
                <div className="post-excerpt">
                  {post.post_content
                    ? post.post_content.substring(0, 150) + "..."
                    : "No content"}
                </div>
              </div>
              <div className="post-footer">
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
          ))
        ) : (
          <div className="empty-category">
            <h3>No posts in this category</h3>
            <p>
              <NavLink to="/addPost">Create your first post</NavLink> in this
              category
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
