import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState("all");

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("https://dummyjson.com/posts");
      setPosts(response.data.posts);
      setFilteredPosts(response.data.posts);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch fake API posts");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedUser(value);

    if (value === "all") {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter((post) => post.userId === Number(value));
      setFilteredPosts(filtered);
    }
  };

  const uniqueUserIds = [...new Set(posts.map((post) => post.userId))];

  return (
    <div className="container">
      <h2>Fake API Posts (DummyJSON)</h2>

      <div className="top-controls">
        <Link to="/">
          <button>Back to Dashboard</button>
        </Link>

        <button onClick={fetchPosts}>Refresh Posts</button>
      </div>

      <div className="filter-box">
        <label>Filter by User ID: </label>
        <select value={selectedUser} onChange={handleFilterChange}>
          <option value="all">All Users</option>
          {uniqueUserIds.map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading posts...</p>}
      {error && <p className="error">Error: {error}</p>}

      {!loading && !error && (
        <div className="card-grid">
          {filteredPosts.map((post) => (
            <div className="card" key={post.id}>
              <h3>{post.title}</h3>
              <p><strong>User ID:</strong> {post.userId}</p>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FakePostList;