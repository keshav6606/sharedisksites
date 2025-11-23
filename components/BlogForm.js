import { useState, useEffect } from "react";
import { ref, push, set } from "firebase/database";
import { db } from "../firebase";

function BlogForm({ editing, setEditing }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setContent(editing.content);
    }
  }, [editing]);

  const handleSubmit = e => {
    e.preventDefault();
    if (editing) {
      set(ref(db, `posts/${editing.id}`), { title, content });
      setEditing(null);
    } else {
      push(ref(db, "posts"), { title, content });
    }
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={e=>setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={e=>setContent(e.target.value)}
        required
      />
      <button type="submit">{editing ? "Update" : "Create"} Post</button>
      {editing && <button onClick={()=>setEditing(null)}>Cancel</button>}
    </form>
  );
}
export default BlogForm;