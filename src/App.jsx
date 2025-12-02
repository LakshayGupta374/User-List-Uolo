import { use, useEffect, useState } from 'react';
import UserCard from './components/UserCard.jsx';

function App() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const LIMIT = 10;
  useEffect(() => {
    async function fetchUsers() {
    try {
      setLoading(true);
      setError("");
      const skip = page * LIMIT;
      const res = await fetch(`https://dummyjson.com/users?skip=${skip}&limit=${LIMIT}`);
      const data = await res.json();
      setUsers(data.users || []);
    }
    catch (err) {
      setError("Failed to load users.");
    } 
    finally {
      setLoading(false);  
    }
  }
    fetchUsers();
  }, [page]);

const handleDeleteUser = (id) => {
  setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
}

  return (
    <div className="app">
      <h1>User List Application</h1>

      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

        <div className="user-list">
        {users.map((user) => (
          <UserCard
          key =  {user.id}
          user = {user}
          onDelete={handleDeleteUser}
          /> 
        ))}
        </div>
        
      <div className="pagination">
        <button onClick={() => setPage(p => Math.max(p - 1, 0))}
        disabled={page === 0 || loading}
        >
          Previous

        </button>
        <span>Page {page + 1}</span>

        <button onClick={() => setPage((p) => p + 1)}
        disabled={loading || users.length === 0}

        > 
          Next

        </button>
    </div>
    </div>
  );
}
export default App;
