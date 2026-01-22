import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2>BlogApp</h2>
      <div>
        <Link to="/">HOME</Link>
        <Link to="/add">ADD</Link>
      </div>
    </div>
  );
};

export default Navbar;
