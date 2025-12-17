import { useState } from "react";
import AddBlog from "./components/AddBlog";
import BlogCard from "./components/Blogcard";
import useBlogs from "./state/useBlog";
import Tasks from "./components/Tasks";


export default function App() {
  const [blogs, setBlogs] = useBlogs();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter blogs based on search
  const filteredBlogs = blogs.filter(
    (blog) =>
      blog.title.toLowerCase().includes(search.toLowerCase()) ||
      blog.content.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBlogs = filteredBlogs.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="flex h-screen">
      <aside className="sidebar">
        <h1>Blog Admin</h1>
        <nav>
          <div>Dashboard</div>
          <div>Blogs</div>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="header">
          <h2>Dashboard</h2>
        </header>

        <main className="main">
          <h3>Add New Blog</h3>
          <AddBlog blogs={blogs} setBlogs={setBlogs} />

          <hr style={{ margin: "1rem 0" }} />

          {/* Search */}
          <input
            type="text"
            placeholder="Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: "100%", marginBottom: "0.5rem", padding: "0.25rem" }}
          />

          {/* Blog List */}
          {currentBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} blogs={blogs} setBlogs={setBlogs} />
          ))}


          {/* Pagination */}
          <div style={{ marginTop: "1rem" }}>
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              style={{ marginRight: "0.5rem" }}
            >
              Prev
            </button>
            <span>
              Page {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              style={{ marginLeft: "0.5rem" }}
            >
              Next
            </button>
          </div>
          <Tasks />
        </main>
      </div>
    </div>
  );
}
