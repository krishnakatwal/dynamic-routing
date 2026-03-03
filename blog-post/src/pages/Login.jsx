import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/admin");
  };
  return (
    <div>
      {isAuthenticated ? (
        <p>You are already logged in!</p>
      ) : (
        <button onClick={handleLogin}>Log In</button>
      )}
    </div>
  );
}
export default LoginPage;
