import { useState, useEffect } from "react";

export default function AddBlog({ blogs, setBlogs }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 2 * 1024 * 1024) { // 2MB limit
      setPreview(URL.createObjectURL(file));
    } else {
      alert("Image is too large or not selected");
      setPreview(null);
    }
  };

  const handleAddBlog = () => {
    if (!title || !content) return alert("Title and content required");
    const newBlog = {
      id: Date.now(),
      title,
      content,
      image: preview,
    };
    setBlogs([newBlog, ...blogs]);
    setTitle("");
    setContent("");
    setPreview(null);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", marginBottom: "0.5rem" }}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        style={{ width: "100%", marginBottom: "0.5rem" }}
      ></textarea>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {preview && (
        <img
          src={preview}
          alt="preview"
          style={{ width: "200px", marginTop: "0.5rem" }}
        />
      )}
      <button onClick={handleAddBlog} style={{ marginTop: "0.5rem" }}>
        Add Blog
      </button>
    </div>
  );
}
