import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import AddCategory from "./Layout/AddCAtegory";
import Navbar from "./Layout/Navbar";
import Category from "./Pages/Category";
import Post from "./Pages/Post";
import CategoryPosts from "./Pages/CategoryPosts";
import AddPost from "./Layout/AddPost";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import PrivateRoute from "./PrivateRoute/privateroute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Category />} />
          <Route path="/posts" element={<Post />} />
          <Route path="/category/:categoryId" element={<CategoryPosts />} />
          <Route path="/addCategory" element={<AddCategory />} />
          <Route path="/addCategory/:id" element={<AddCategory />} />
          <Route path="/addPost" element={<AddPost />} />
          <Route path="/addPost/:id" element={<AddPost />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
