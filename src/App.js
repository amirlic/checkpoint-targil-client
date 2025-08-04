import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function App() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    emailAddress: '',
    password: ''
  });

  // Fetch all users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data.users);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/create`, formData);
      
      alert('User created successfully!');
      fetchUsers();
      
      setFormData({ firstName: '', lastName: '', emailAddress: '', password: '' });
    } catch (error) {
      alert(error.response?.data?.error || 'Failed to create user');
    }
  };

  const handleDeleteUser = async (userEmail, firstName, lastName) => {
    if (window.confirm(`Are you sure you want to delete user: ${firstName} ${lastName}?`)) {
      try {
        // Send email and name to server for user identification and deletion
        await axios.delete(`${API_URL}/delete`, {
          data: {
            emailAddress: userEmail,
            firstName: firstName,
            lastName: lastName
          }
        });
        alert('User deleted successfully!');
        fetchUsers();
      } catch (error) {
        alert(error.response?.data?.error || 'Failed to delete user');
      }
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Admin Panel - User Management</h1>
        
        {/* Create User Form */}
        <div className="admin-section">
          <h2>Create New User</h2>
          <form onSubmit={handleCreate} className="auth-form">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
            
            <input
              type="email"
              name="emailAddress"
              placeholder="Email Address"
              value={formData.emailAddress}
              onChange={handleChange}
              required
            />
            
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            
            <button type="submit">
              Create User
            </button>
          </form>
        </div>
      </header>

      {/* Users List */}
      <main className="main-content">
        <h3>All Users ({users.length})</h3>
        <div className="users-list">
          {users.map(u => (
            <div key={u._id} className="user-card">
              <h4>{u.firstName} {u.lastName}</h4>
              <p>{u.emailAddress}</p>
              <small>Created: {new Date(u.createdAt).toLocaleDateString()}</small>
              <button 
                onClick={() => handleDeleteUser(u.emailAddress, u.firstName, u.lastName)}
                className="delete-user-btn"
              >
                Delete User
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
