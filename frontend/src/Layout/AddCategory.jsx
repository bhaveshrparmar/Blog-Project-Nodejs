import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import Api from "./Api";
import { useNavigate, useParams } from "react-router-dom";
import "../styles/AddCategory.css";

export default function AddCategory() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const { id } = useParams();
  const redirect = useNavigate();

  async function handleAddCategory(data) {
    try {
      if (!id) {
        await Api.post("/category", data);
      } else {
        await Api.put(`/category/${id}`, data);
      }
      redirect("/");
    } catch (error) {
      console.error("Error category:", error);
      alert("Error category!");
    }
  }

  async function loadCategoryData() {
    if (id) {
      try {
        const res = await Api.get("/category");
        const categories = res.data.records || [];
        const currentCategory = categories.find((cat) => cat._id === id);
        if (currentCategory) {
          reset(currentCategory);
        }
      } catch (error) {
        console.error("Error loading category:", error);
      }
    }
  }

  useEffect(() => {
    loadCategoryData();
  }, [id, reset]);

  return (
    <div className="add-category-container">
      <div className="category-form-wrapper">
        <div className="form-header">
          <h1>{id ? "📝 Edit Category" : "➕ Create New Category"}</h1>
          <p>Organize your blog posts with categories</p>
        </div>

        <form
          className="category-form"
          onSubmit={handleSubmit(handleAddCategory)}
        >
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Category Name *
            </label>
            <input
              type="text"
              id="name"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              placeholder="e.g., Technology, Travel, Lifestyle..."
              {...register("name", {
                required: "Category name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
                maxLength: {
                  value: 50,
                  message: "Name cannot exceed 50 characters",
                },
              })}
            />
            {errors.name && (
              <div className="invalid-feedback">{errors.name.message}</div>
            )}
            <small className="form-text">
              Choose a meaningful name for your category
            </small>
          </div>

          <div className="form-actions">
            {id ? (
              <button type="submit" className="btn btn-success">
                Update Category
              </button>
            ) : (
              <button type="submit" className="btn btn-primary">
                Create Category
              </button>
            )}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => redirect("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <div className="category-tips">
        <h3>💡 Tips for Categories</h3>
        <ul>
          <li>Make category names short and descriptive</li>
          <li>Use names that reflect your blog's niche</li>
          <li>Avoid using special characters</li>
          <li>Keep category names consistent</li>
        </ul>
      </div>
    </div>
  );
}
