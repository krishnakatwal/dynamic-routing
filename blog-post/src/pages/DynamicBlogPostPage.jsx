import { useParams, useNavigate } from "react-router-dom";
import { posts } from "../lib/blogdata";

function DynamicBlogPostPage() {
  const { slug } = useParams(); //capture : slug from url
  // const navigate = useNavigate();

  //find the post by slug
  const post = posts.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
  if (!post) {
    return <h2>post not found</h2>;
  }

  return (
    <div style={{maxWidth: "700px", margin: "40px auto", padding: "20px"}}>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      {/**navigate comes from the useNavigate hook in React Router.
           Passing -1 tells React Router to go back one step in the browser history. */}
      <button onClick={() => navigate(-1)}>Back to Blog</button>
    </div>
  );
}
export default DynamicBlogPostPage;
