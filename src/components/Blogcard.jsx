export default function BlogCard({ blog, blogs, setBlogs }) {
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      setBlogs(blogs.filter((b) => b.id !== blog.id));
    }
  };

  const handleEdit = () => {
    const newTitle = prompt("Edit Title", blog.title);
    const newContent = prompt("Edit Content", blog.content);
    if (newTitle && newContent) {
      const updatedBlogs = blogs.map((b) =>
        b.id === blog.id ? { ...b, title: newTitle, content: newContent } : b
      );
      setBlogs(updatedBlogs);
    }
  };

  return (
    <div className="blog-card">
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }}
        />
      )}
      <h4>{blog.title}</h4>
      <p>{blog.content}</p>
      <button onClick={handleEdit} style={{ marginRight: "0.5rem" }}>
        Edit
      </button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
