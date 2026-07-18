import { useParams, Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import "./BlogDetail.css";

function BlogDetail() {
  const { id } = useParams();

  const {
    data: blog,
    loading,
    error,
  } = useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="detail-container">
      <div className="blog-card">

        <img
          src={`https://picsum.photos/900/450?random=${blog.id}`}
          alt={blog.title}
          className="blog-image"
        />

        <div className="blog-content">

          <span className="tag">● JAVASCRIPT</span>

          <h1>{blog.title}</h1>

          <p>{blog.body}</p>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Doloremque, ipsa. Voluptatibus laborum illum accusamus
            aspernatur molestias numquam magni reprehenderit.
          </p>

          <Link to="/" className="back-btn">
            ← Back to Blogs
          </Link>

        </div>

      </div>
    </div>
  );
}

export default BlogDetail;