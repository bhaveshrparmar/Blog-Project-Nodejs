import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Api from "./Api";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/AddPost.css";

export default function AddPost() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { id } = useParams();
  const redirect = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleAddPost(data) {
    setLoading(true);
    try {
      if (!id) {
        await Api.post("/post", data);
      } else {
        await Api.put(`/post/${id}`, data);
      }
      redirect("/");
    } catch (error) {
      console.error("Error saving post:", error);
      alert("Error saving post!");
    } finally {
      setLoading(false);
    }
  }

  async function loadPostData() {
    if (id) {
      try {
        const res = await Api.get("/post");
        const posts = res.data.records || [];
        const currentPost = posts.find((post) => post._id === id);
        if (currentPost) {
          reset(currentPost);
        }
      } catch (error) {
        console.error("Error loading post:", error);
      }
    }
  }

  async function loadCategories() {
    try {
      const res = await Api.get("/category");
      setCategories(res.data.records || []);
    } catch (error) {
      console.error("Error loading categories:", error);
    }
  }

  useEffect(() => {
    loadPostData();
    loadCategories();
  }, [id]);

  return (
    <div className="add-post-container">
      <div className="add-post-header">
        <h1>{id ? "Edit Post" : "Create New Post"}</h1>
        <p>Share your thoughts with the world</p>
      </div>

      <form className="post-form" onSubmit={handleSubmit(handleAddPost)}>
        <div className="form-group">
          <label htmlFor="post_title" className="form-label">
            Post Title *
          </label>
          <input
            type="text"
            id="post_title"
            className={`form-control ${errors.post_title ? "is-invalid" : ""}`}
            placeholder="Enter an engaging title..."
            {...register("post_title", {
              required: "Post title is required",
              minLength: {
                value: 5,
                message: "Title must be at least 5 characters",
              },
            })}
          />
          {errors.post_title && (
            <div className="invalid-feedback">{errors.post_title.message}</div>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category" className="form-label">
              Category *
            </label>
            <select
              id="category"
              className="form-control"
              {...register("category", {
                required: "Please select a category",
              })}
            >
              <option value="">-- Select a Category --</option>
              {categories?.map((cat, index) => (
                <option key={index} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <div className="invalid-feedback">{errors.category.message}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="publish_date" className="form-label">
              Publish Date *
            </label>
            <input
              type="date"
              id="publish_date"
              className="form-control"
              {...register("publish_date", {
                required: "Publish date is required",
              })}
            />
            {errors.publish_date && (
              <div className="invalid-feedback">
                {errors.publish_date.message}
              </div>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="author" className="form-label">
            Author Name
          </label>
          <input
            type="text"
            id="author"
            className="form-control"
            placeholder="Your name (optional)"
            {...register("author")}
          />
        </div>

        <div className="form-group">
          <label htmlFor="post_content" className="form-label">
            Post Content *
          </label>
          <textarea
            id="post_content"
            className={`form-control ${errors.post_content ? "is-invalid" : ""}`}
            placeholder="Write your post content here..."
            rows="12"
            {...register("post_content", {
              required: "Post content is required",
              minLength: {
                value: 10,
                message: "Content must be at least 10 characters",
              },
            })}
          />
          {errors.post_content && (
            <div className="invalid-feedback">
              {errors.post_content.message}
            </div>
          )}
        </div>

        <div className="form-actions">
          {id ? (
            <button
              type="submit"
              className="btn btn-success btn-lg"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Post"}
            </button>
          ) : (
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? "Publishing..." : "Publish Post"}
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-lg"
            onClick={() => redirect("/")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
