import { useEffect, useState } from "react";
import { ref, onValue, remove } from "firebase/database";
import { db, auth } from "../firebase";
import BlogForm from "./BlogForm";

function AdminPanel() {
  const [posts, setPosts] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    // Check for authentication
    if (!auth.currentUser) window.location.href = "/login";
    onValue(ref(db, "posts"), snapshot => {
      const data = snapshot.val();
      if (data) {
        setPosts(Object.entries(data).map(([id, post]) => ({ id, ...post })));
      } else {
        setPosts([]);
      }
    });
  }, []);

  const handleEdit = post => setEditing(post);
  const handleDelete = id => remove(ref(db, `posts/${id}`));

  return (
    <div>
      <h2>Admin Panel</h2>
      <BlogForm editing={editing} setEditing={setEditing} />
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <b>{post.title}</b>
            <button onClick={() => handleEdit(post)}>Edit</button>
            <button onClick={() => handleDelete(post.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default AdminPanel;