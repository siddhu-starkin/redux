import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addEmployee, updateEmployee, deleteEmployee } from '../redux/employeeSlice';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [currentUser, setCurrentUser] = useState(null);

  // Get employees from Redux store
  const employees = useSelector((state) => state.employee.employees);

  useEffect(() => {
    // Check if user is logged in
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      // Redirect to login if not logged in
      navigate('/');
    } else {
      setCurrentUser(user);
    }
  }, [navigate]);

  const [editingEmployee, setEditingEmployee] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    position: '',
    department: '',
    email: '',
    salary: ''
  });

  // Add employee modal state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEmployeeData, setNewEmployeeData] = useState({
    name: '',
    position: '',
    department: '',
    email: '',
    salary: ''
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      dispatch(deleteEmployee(id));
      alert('Employee deleted successfully!');
    }
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee.id);
    setEditFormData({
      name: employee.name,
      position: employee.position,
      department: employee.department,
      email: employee.email,
      salary: employee.salary
    });
  };

  const handleEditChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveEdit = (id) => {
    dispatch(updateEmployee({ id, data: editFormData }));
    setEditingEmployee(null);
    alert('Employee updated successfully!');
  };

  const handleCancelEdit = () => {
    setEditingEmployee(null);
  };

  // Add employee handlers
  const handleOpenAddModal = () => {
    setShowAddModal(true);
  };

  const handleCloseAddModal = () => {
    setShowAddModal(false);
    setNewEmployeeData({
      name: '',
      position: '',
      department: '',
      email: '',
      salary: ''
    });
  };

  const handleNewEmployeeChange = (e) => {
    setNewEmployeeData({
      ...newEmployeeData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddEmployee = (e) => {
    e.preventDefault();
    
    // Validation
    if (!newEmployeeData.name || !newEmployeeData.position || !newEmployeeData.department || 
        !newEmployeeData.email || !newEmployeeData.salary) {
      alert('Please fill in all fields');
      return;
    }

    // Generate new ID
    const newId = employees.length > 0 ? Math.max(...employees.map(emp => emp.id)) + 1 : 1;
    
    // Add employee to Redux store
    dispatch(addEmployee({
      id: newId,
      ...newEmployeeData
    }));

    alert('Employee added successfully!');
    handleCloseAddModal();
  };

  const handleLogout = () => {
    // Clear current user from localStorage
    localStorage.removeItem('currentUser');
    alert('Logged out successfully!');
    navigate('/');
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <div>
          <h1>Employee Management System</h1>
          {currentUser && <p className="welcome-text">Welcome, {currentUser.fullName}!</p>}
        </div>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </header>
      
      <div className="content">
        <div className="table-header">
          <h2>Employee Directory</h2>
          <div className="header-actions">
            <p>Total Employees: {employees.length}</p>
            <button onClick={handleOpenAddModal} className="btn-add-employee">
              + Add Employee
            </button>
          </div>
        </div>
        
        <div className="table-container">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Position</th>
                <th>Department</th>
                <th>Email</th>
                <th>Salary</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>
                    {editingEmployee === employee.id ? (
                      <input
                        type="text"
                        name="name"
                        value={editFormData.name}
                        onChange={handleEditChange}
                        className="edit-input"
                      />
                    ) : (
                      employee.name
                    )}
                  </td>
                  <td>
                    {editingEmployee === employee.id ? (
                      <input
                        type="text"
                        name="position"
                        value={editFormData.position}
                        onChange={handleEditChange}
                        className="edit-input"
                      />
                    ) : (
                      employee.position
                    )}
                  </td>
                  <td>
                    {editingEmployee === employee.id ? (
                      <input
                        type="text"
                        name="department"
                        value={editFormData.department}
                        onChange={handleEditChange}
                        className="edit-input"
                      />
                    ) : (
                      employee.department
                    )}
                  </td>
                  <td>
                    {editingEmployee === employee.id ? (
                      <input
                        type="email"
                        name="email"
                        value={editFormData.email}
                        onChange={handleEditChange}
                        className="edit-input"
                      />
                    ) : (
                      employee.email
                    )}
                  </td>
                  <td>
                    {editingEmployee === employee.id ? (
                      <input
                        type="text"
                        name="salary"
                        value={editFormData.salary}
                        onChange={handleEditChange}
                        className="edit-input"
                      />
                    ) : (
                      employee.salary
                    )}
                  </td>
                  <td>
                    {editingEmployee === employee.id ? (
                      <div className="action-buttons">
                        <button
                          onClick={() => handleSaveEdit(employee.id)}
                          className="btn-save"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="btn-cancel"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="action-buttons">
                        <button
                          onClick={() => handleEdit(employee)}
                          className="btn-edit"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(employee.id)}
                          className="btn-delete"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Employee Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={handleCloseAddModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Employee</h2>
              <button className="modal-close" onClick={handleCloseAddModal}>&times;</button>
            </div>
            <form onSubmit={handleAddEmployee} className="modal-form">
              <div className="modal-form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={newEmployeeData.name}
                  onChange={handleNewEmployeeChange}
                  placeholder="Enter full name"
                  required
                />
              </div>
              <div className="modal-form-group">
                <label htmlFor="position">Position *</label>
                <input
                  type="text"
                  id="position"
                  name="position"
                  value={newEmployeeData.position}
                  onChange={handleNewEmployeeChange}
                  placeholder="Enter position"
                  required
                />
              </div>
              <div className="modal-form-group">
                <label htmlFor="department">Department *</label>
                <input
                  type="text"
                  id="department"
                  name="department"
                  value={newEmployeeData.department}
                  onChange={handleNewEmployeeChange}
                  placeholder="Enter department"
                  required
                />
              </div>
              <div className="modal-form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={newEmployeeData.email}
                  onChange={handleNewEmployeeChange}
                  placeholder="Enter email address"
                  required
                />
              </div>
              <div className="modal-form-group">
                <label htmlFor="salary">Salary *</label>
                <input
                  type="text"
                  id="salary"
                  name="salary"
                  value={newEmployeeData.salary}
                  onChange={handleNewEmployeeChange}
                  placeholder="e.g., $75,000"
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={handleCloseAddModal} className="btn-modal-cancel">
                  Cancel
                </button>
                <button type="submit" className="btn-modal-submit">
                  Add Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
