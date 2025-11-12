import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmployee } from '../context/EmployeeContext';
import {
  Container,
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Snackbar,
  Alert,
  AppBar,
  Toolbar,
  Chip,
  Stack
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Add as AddIcon,
  Logout as LogoutIcon,
  Close as CloseIcon
} from '@mui/icons-material';

function Home() {
  const navigate = useNavigate();
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useEmployee();
  const [currentUser, setCurrentUser] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    position: '',
    department: '',
    email: '',
    salary: ''
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [newEmployeeData, setNewEmployeeData] = useState({
    name: '',
    position: '',
    department: '',
    email: '',
    salary: ''
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      navigate('/');
    } else {
      setCurrentUser(user);
    }
  }, [navigate]);

  const handleDeleteClick = (id) => {
    setEmployeeToDelete(id);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    if (employeeToDelete) {
      deleteEmployee(employeeToDelete);
      setSnackbar({ open: true, message: 'Employee deleted successfully!', severity: 'success' });
      setShowDeleteDialog(false);
      setEmployeeToDelete(null);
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
    updateEmployee({ id, data: editFormData });
    setEditingEmployee(null);
    setSnackbar({ open: true, message: 'Employee updated successfully!', severity: 'success' });
  };

  const handleCancelEdit = () => {
    setEditingEmployee(null);
    setEditFormData({
      name: '',
      position: '',
      department: '',
      email: '',
      salary: ''
    });
  };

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
    
    if (!newEmployeeData.name || !newEmployeeData.position || !newEmployeeData.department || 
        !newEmployeeData.email || !newEmployeeData.salary) {
      setSnackbar({ open: true, message: 'Please fill in all fields', severity: 'error' });
      return;
    }

    const newId = employees.length > 0 ? Math.max(...employees.map(emp => emp.id)) + 1 : 1;
    
    addEmployee({
      id: newId,
      ...newEmployeeData
    });

    setSnackbar({ open: true, message: 'Employee added successfully!', severity: 'success' });
    handleCloseAddModal();
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setSnackbar({ open: true, message: 'Logged out successfully!', severity: 'success' });
    setTimeout(() => {
      navigate('/');
    }, 500);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Employee Management System
          </Typography>
          {currentUser && (
            <Chip 
              label={`Welcome, ${currentUser.fullName}!`} 
              color="secondary" 
              sx={{ mr: 2 }}
            />
          )}
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Employee Directory
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Chip label={`Total Employees: ${employees.length}`} color="primary" variant="outlined" />
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleOpenAddModal}
              size="large"
            >
              Add Employee
            </Button>
          </Stack>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Position</strong></TableCell>
                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Salary</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id} hover>
                  <TableCell>{employee.id}</TableCell>
                  <TableCell>
                    {editingEmployee === employee.id ? (
                      <TextField
                        size="small"
                        name="name"
                        value={editFormData.name}
                        onChange={handleEditChange}
                        fullWidth
                      />
                    ) : (
                      employee.name
                    )}
                  </TableCell>
                  <TableCell>
                    {editingEmployee === employee.id ? (
                      <TextField
                        size="small"
                        name="position"
                        value={editFormData.position}
                        onChange={handleEditChange}
                        fullWidth
                      />
                    ) : (
                      employee.position
                    )}
                  </TableCell>
                  <TableCell>
                    {editingEmployee === employee.id ? (
                      <TextField
                        size="small"
                        name="department"
                        value={editFormData.department}
                        onChange={handleEditChange}
                        fullWidth
                      />
                    ) : (
                      employee.department
                    )}
                  </TableCell>
                  <TableCell>
                    {editingEmployee === employee.id ? (
                      <TextField
                        size="small"
                        name="email"
                        type="email"
                        value={editFormData.email}
                        onChange={handleEditChange}
                        fullWidth
                      />
                    ) : (
                      employee.email
                    )}
                  </TableCell>
                  <TableCell>
                    {editingEmployee === employee.id ? (
                      <TextField
                        size="small"
                        name="salary"
                        value={editFormData.salary}
                        onChange={handleEditChange}
                        fullWidth
                      />
                    ) : (
                      employee.salary
                    )}
                  </TableCell>
                  <TableCell align="center">
                    {editingEmployee === employee.id ? (
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <IconButton
                          color="primary"
                          onClick={() => handleSaveEdit(employee.id)}
                          size="small"
                        >
                          <SaveIcon />
                        </IconButton>
                        <IconButton
                          color="secondary"
                          onClick={handleCancelEdit}
                          size="small"
                        >
                          <CancelIcon />
                        </IconButton>
                      </Stack>
                    ) : (
                      <Stack direction="row" spacing={1} justifyContent="center">
                        <IconButton
                          color="primary"
                          onClick={() => handleEdit(employee)}
                          size="small"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          color="error"
                          onClick={() => handleDeleteClick(employee.id)}
                          size="small"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Stack>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>

      {/* Add Employee Dialog */}
      <Dialog open={showAddModal} onClose={handleCloseAddModal} maxWidth="sm" fullWidth>
        <DialogTitle>
          Add New Employee
          <IconButton
            aria-label="close"
            onClick={handleCloseAddModal}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <form onSubmit={handleAddEmployee}>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Full Name"
              name="name"
              type="text"
              fullWidth
              variant="outlined"
              value={newEmployeeData.name}
              onChange={handleNewEmployeeChange}
              required
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Position"
              name="position"
              type="text"
              fullWidth
              variant="outlined"
              value={newEmployeeData.position}
              onChange={handleNewEmployeeChange}
              required
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Department"
              name="department"
              type="text"
              fullWidth
              variant="outlined"
              value={newEmployeeData.department}
              onChange={handleNewEmployeeChange}
              required
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Email"
              name="email"
              type="email"
              fullWidth
              variant="outlined"
              value={newEmployeeData.email}
              onChange={handleNewEmployeeChange}
              required
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              label="Salary"
              name="salary"
              type="text"
              fullWidth
              variant="outlined"
              value={newEmployeeData.salary}
              onChange={handleNewEmployeeChange}
              placeholder="e.g., $75,000"
              required
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseAddModal}>Cancel</Button>
            <Button type="submit" variant="contained">Add Employee</Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onClose={() => setShowDeleteDialog(false)}>
        <DialogTitle>Delete Employee</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this employee? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Home;
