import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './user.css';

const User = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    course: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/users");
      setUsers(response.data);
    } catch (error) {
      console.log("Error while fetching data", error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        // Update existing user
        await axios.put(`http://localhost:8000/api/update/${editUserId}`, formData);
        alert("User updated successfully!");
      } else {
        // Create new user
        await axios.post("http://localhost:8000/api/create", formData);
        alert("User added successfully!");
      }
      setFormData({ name: '', email: '', age: '', course: '' });
      setShowForm(false);
      setIsEditing(false);
      setEditUserId(null);
      fetchData(); // Refresh the user list
    } catch (error) {
      console.log("Error while saving user", error);
      alert(isEditing ? "Failed to update user!" : "Failed to add user!");
    }
  };

  const handleEdit = (user) => {
    setIsEditing(true);
    setEditUserId(user._id);
    setFormData({
      name: user.name,
      email: user.email,
      age: user.age,
      course: user.course
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:8000/api/delete/${id}`);
        alert("User deleted successfully!");
        fetchData(); // Refresh the user list
      } catch (error) {
        console.log("Error while deleting user", error);
        alert("Failed to delete user!");
      }
    }
  };

  const handleCancel = () => {
    setFormData({ name: '', email: '', age: '', course: '' });
    setShowForm(false);
    setIsEditing(false);
    setEditUserId(null);
  };

  return (
    <div className="user-page-bg">
      <div className="user-card-container">
        {/* Add User Button */}
        <button 
          className="btn btn-dark add-user-btn"
          onClick={() => {
            if (showForm && !isEditing) {
              setShowForm(false);
            } else if (!isEditing) {
              setShowForm(!showForm);
            }
          }}
          disabled={isEditing}
        >
          {showForm && !isEditing ? (
            <>Close Form <i className="bi bi-x-circle ms-2"></i></>
          ) : (
            <>Add User <i className="bi bi-person-plus-fill ms-2"></i></>
          )}
        </button>

        {/* Add/Edit User Form */}
        {showForm && (
          <div className="add-user-form">
            <h4 className="form-title">
              <i className={`bi ${isEditing ? 'bi-pencil-square' : 'bi-person-plus-fill'} me-2`}></i>
              {isEditing ? 'Edit User' : 'Add New User'}
            </h4>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email"
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="Enter age"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Course</label>
                  <input
                    type="text"
                    name="course"
                    value={formData.course}
                    onChange={handleInputChange}
                    placeholder="Enter course"
                    required
                  />
                </div>
              </div>
              <div className="form-buttons">
                <button type="submit" className="btn btn-success submit-btn">
                  <i className="bi bi-check-circle me-2"></i>
                  {isEditing ? 'Update' : 'Submit'}
                </button>
                <button type="button" className="btn btn-secondary cancel-btn" onClick={handleCancel}>
                  <i className="bi bi-x-circle me-2"></i>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-bordered user-custom-table">
            <thead>
              <tr>
                <th>S.No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">
                    No Data Found
                  </td>
                </tr>
              ) : (
                users.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.age}</td>
                    <td>{user.course}</td>
                    <td>
                      {/* Edit Button */}
                      <button 
                        className="btn btn-info action-square-btn me-2"
                        onClick={() => handleEdit(user)}
                      >
                        <i className="bi bi-pencil-square text-white fs-5"></i>
                      </button>
                      {/* Delete Button */}
                      <button 
                        className="btn btn-danger action-square-btn"
                        onClick={() => handleDelete(user._id)}
                      >
                        <i className="bi bi-trash-fill text-white fs-5"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default User;