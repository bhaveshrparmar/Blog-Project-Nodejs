import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Api from "../Layout/Api";
import "../styles/Post.css";

export default function Post() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await Api.get("/post");
        setPosts(res.data.records || []);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setPosts([]);
      }
    };

    fetchPosts();
  }, []);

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

  return (
    <div className="blog-container">
      <div className="blog-header">
        <div>
          <h1>My Blog Posts</h1>
        </div>
        <NavLink className="btn btn-primary btn-lg" to="/addPost">
          + Write New Post
        </NavLink>
      </div>

      <div className="posts-grid">
        {posts && posts.length > 0 ? (
          posts.map((post, index) => (
            <div key={index} className="post-card">
              <div className="post-card-header">
                <h2 className="post-title">{post.post_title}</h2>
                <span className="post-category">
                  {post.category?.name || "Uncategorized"}
                </span>
              </div>
              <div className="post-meta">
                <span className="post-date">📅 {post.publish_date}</span>
                {post.author && (
                  <span className="post-author">✍️ {post.author}</span>
                )}
              </div>
              <div className="post-content-preview">
                {post.post_content
                  ? post.post_content.substring(0, 150) + "..."
                  : "No content"}
              </div>
              <div className="post-actions">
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
          <div className="no-posts">
            <p>
              No posts yet.{" "}
              <NavLink to="/addPost">Create your first post</NavLink>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
