import React from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container">
      <h1>React API Integration Dashboard</h1>
      <p>Select a module to view data:</p>

      <div className="button-group">
        <Link to="/local-users">
          <button>Local Users</button>
        </Link>

        <Link to="/users-api">
          <button>Users API</button>
        </Link>

        <Link to="/fake-posts">
          <button>Fake API Posts</button>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;