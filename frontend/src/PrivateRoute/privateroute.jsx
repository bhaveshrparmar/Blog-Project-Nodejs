import React, { useEffect, useState } from "react";
import Api from "../Layout/Api";
import { Navigate, Outlet } from "react-router-dom";
import { ClipLoader } from "react-spinners";

export default function PrivateRoute() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  async function checkAuth() {
    try {
      const res = await Api.get("/user/checkAuth");
      if (res.data.success) {
        setUser(res.data.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Auth check failed:", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center mt-5"
        style={{ height: "50vh" }}
      >
        <ClipLoader color="#3498db" size={70} />
      </div>
    );
  }
  return user != null ? <Outlet /> : <Navigate to="/login" />;
}