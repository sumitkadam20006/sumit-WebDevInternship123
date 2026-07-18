import { useState } from "react";
import { Link } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useDebounce } from "../hooks/useDebounce";

function BlogList() {
  const {
    data: blogs,
    loading,
    error,
  } = useFetch("https://jsonplaceholder.typicode.com/posts");

  const [search, setSearch] = useState("");

  const debounceSearch = useDebounce(search, 300);

  if (loading) return <h2>Loading Blogs...</h2>;

  if (error) return <h2>{error}</h2>;

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(debounceSearch.toLowerCase())
  );

  return (
    <div className="container">

      <h1 className="title"> * Blog App *</h1>

      <input
        className="search"
        type="text"
        placeholder=" Search Blog..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p className="count">
        Showing {filteredBlogs.length} of {blogs.length} articles
      </p>

      <div className="products">
        {filteredBlogs.map((blog) => (
          <div className="card" key={blog.id}>

            <img
              src={`https://picsum.photos/600/400?random=${blog.id}`}
              alt={blog.title}
            />

            <div className="content">

              <span className="category">
                ● JAVASCRIPT
              </span>

              <h2>{blog.title}</h2>

              <p>{blog.body}</p>

              <div className="author">

                <div className="avatar">
                  MJ
                </div>

                <div className="info">
                  <h4>Marcus Johnson</h4>
                  <span>1 min read • Jan 2, 2025</span>
                </div>

              </div>

              <div className="footer">

                <Link to={`/blog/${blog.id}`}>
                  Read More →
                </Link>

                <div className="icons">
                </div>

              </div>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default BlogList;