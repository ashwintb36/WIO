import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css';

function ViewUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/users`);
        setUsers(response.data);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      }
    };
    fetchUsers();
  }, []);

  // --- START: NEW FUNCTION TO HANDLE USER REMOVAL ---
  const handleRemoveUser = async (userId) => {
    // Confirmation dialog to prevent accidental deletion
    if (window.confirm('Are you sure you want to permanently remove this user?')) {
      try {
        // Send a DELETE request to the backend
        await axios.delete(`${process.env.REACT_APP_API_URL}/users/${userId}`);
        
        // Update the state to remove the user from the list without a page refresh
        setUsers(users.filter(user => user._id !== userId));

      } catch (error) {
        console.error("Failed to remove user:", error);
        alert(error.response?.data?.message || 'Could not remove the user.');
      }
    }
  };
  // --- END: NEW FUNCTION TO HANDLE USER REMOVAL ---

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Registered Users</h1>
      </div>
      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Username</th>
              <th>User Type</th>
              {/* Add an "Actions" header */}
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td className="font-semibold">{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phonenumber}</td>
                <td>{user.username}</td>
                <td>{user.usertype}</td>
                {/* Add the cell with the remove button */}
                <td className="text-center">
                  {/* The button is disabled for admin users to prevent self-deletion */}
                  <button
                    onClick={() => handleRemoveUser(user._id)}
                    className="action-btn delete"
                    title="Remove User"
                    disabled={user.usertype === 'admin'}
                  >
                    <i className="fa fa-trash-alt"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewUsers;

