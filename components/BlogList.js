import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";

function BlogList() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    onValue(ref(db, "posts"), snapshot => {
      const data = snapshot.val();
      if (data) {
        setPosts(Object.entries(data).map(([id, post]) => ({ id, ...post })));
      } else {
        setPosts([]);
      }
    });
  }, []);
  return (
    <div>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <a href={`/post/${post.id}`}><h3>{post.title}</h3></a>
            <p>{post.excerpt || post.content.slice(0, 120)}...</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default BlogList;