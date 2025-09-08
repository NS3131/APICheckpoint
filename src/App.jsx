import React, { useEffect, useState } from 'react';
import './App.css';
import User from './components/user.jsx';

function App() {
  const [users, setUsers] = useState([]);

  // ✅ Fetch users when the component mounts
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error('Error fetching users:', err));
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">👥 API User List</h1>

      <div className="flex flex-wrap justify-center gap-6">
        {users.map(user => (
          <User key={user.id} {...user} />
        ))}
      </div>
    </div>
  );
}

export default App;
// Compare this snippet from APIapp/src/data/users.js:
