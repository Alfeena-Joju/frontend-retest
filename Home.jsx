import { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/blogs").then((res) => {
      setBlogs(res.data);
    });
  }, []);

  const deleteBlog = (id) => {
    axios.delete(`http://localhost:3001/delete/${id}`).then(() => {
      setBlogs(blogs.filter((b) => b._id !== id));
    });
  };

  return (
    <div className="container">
      {blogs.map((blog) => (
        <div className="card" key={blog._id}>
          <img src={blog.image} />
          <p>{blog.category}</p>
          <h3>{blog.title}</h3>
          <button onClick={() => deleteBlog(blog._id)}>DELETE</button>
          <button>UPDATE</button>
        </div>
      ))}
    </div>
  );
};

export default Home;
