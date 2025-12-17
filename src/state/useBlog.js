import { useState, useEffect } from "react";

export default function useBlogs() {
  const [blogs, setBlogs] = useState(() => {
    return JSON.parse(localStorage.getItem("blogs")) || [];
  });

  useEffect(() => {
    localStorage.setItem("blogs", JSON.stringify(blogs));
  }, [blogs]);

  return [blogs, setBlogs];
}
