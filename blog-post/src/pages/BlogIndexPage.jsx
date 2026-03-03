import { posts } from "../lib/blogdata";
import { Link } from "react-router-dom";

function BlogIndexPage() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ marginBottom: "16px" }}>Blog Posts</h2>
      <div>
        <ol>
          {posts.map((post) => (
            <li key={post.id} style={{ listStyle: "none" }}>
              {/* Link to the dynamic post page using the slug */}
              <Link to={`/blog/${post.slug}`}>{post.title}</Link>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
export default BlogIndexPage;
