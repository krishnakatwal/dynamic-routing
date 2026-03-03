import "./App.css";
import { Link, Route, Routes, Navigate } from "react-router-dom";
import BlogIndexPage from "./pages/BlogIndexPage";
import DynamicBlogPostPage from "./pages/DynamicBlogPostPage";
import LoginPage from "./pages/Login";
import Navbar from "./components/Navbar";
import AdminPage from "./pages/AdminPage";
import { useAuth } from "./context/AuthContext";

function App() {
  const { isAuthenticated } = useAuth();
  return (
    <>
      <Navbar />

      <Routes>
        {/* <Route path="/" element={<h1>Home</h1>} /> */}
        <Route path="/login" element={<LoginPage />} />

        {/* Blog Index Page */}
        <Route path="/blog" element={<BlogIndexPage />} />
        {/* Dynamic Blog Post Page */}
        <Route path="/blog/:slug" element={<DynamicBlogPostPage />} />

        {/* Protected Admin Page */}
        <Route
          path="/admin"
          element={isAuthenticated ? <AdminPage /> : <Navigate to="/login" />}
        />
        {/* <Route
          path="/admin"
          element={
            isAuthenticated ? <AdminPage /> : <Navigate to="/login" replace />
          }
        /> */}

        <Route path="*" element={<h2>Page Not Found</h2>} />
      </Routes>
    </>
  );
}

export default App;
