import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./PAGES/blog/Home";
import Login from "./PAGES/auth/Login";
import Register from "./PAGES/auth/Register";
import AddBlog from "./PAGES/blog/AddBlog";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />

        <Route path="/register" element={<Register />} />
        <Route path="/addblog" element={<AddBlog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
