import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  return (
    <nav style={{ padding: "10px 20px"} }> 
      <ul style={{display: "flex", listStyle: "none", margin: 0, padding: 0, gap: "20px", alignItems: "center" }}>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/blog">Blog</Link>
        </li>
        {isAuthenticated ? (
          <div>
            <li>
              <Link to="/admin">Admin</Link>
            </li>
            <li>
              <button onClick={handleLogout}>Log Out</button>
            </li>
          </div>
        ) : (
          <li>
            <Link to="/login">Log In</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
export default Navbar;
