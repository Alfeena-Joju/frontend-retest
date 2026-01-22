import React, { useState } from "react";
import axios from "axios";

const Add = () => {
  const [form, setForm] = useState({
    title: "",
    category: "",
    image: "",
    description: "",
  });

  // handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle add button
  const addBlog = () => {
    axios
      .post("http://localhost:3001/blog/add", form)
      .then((res) => {
        alert("Blog Added Successfully");
        setForm({
          title: "",
          category: "",
          image: "",
          description: "",
        });
      })
      .catch((err) => {
        console.log(err);
        alert("Error adding blog");
      });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Add Blog</h2>

      <input
        type="text"
        placeholder="Title"
        name="title"
        value={form.title}
        onChange={handleChange}
      />

      <input
        type="text"
        placeholder="Category"
        name="category"
        value={form.category}
        onChange={handleChange}
        style={{ marginLeft: "10px" }}
      />

      <input
        type="text"
        placeholder="Image URL"
        name="image"
        value={form.image}
        onChange={handleChange}
        style={{ marginLeft: "10px" }}
      />

      <input
        type="text"
        placeholder="Description"
        name="description"
        value={form.description}
        onChange={handleChange}
        style={{ marginLeft: "10px" }}
      />

      <button
        onClick={addBlog}
        style={{
          marginLeft: "10px",
          backgroundColor: "purple",
          color: "white",
          border: "none",
          padding: "6px 12px",
        }}
      >
        ADD
      </button>
    </div>
  );
};

export default Add;
