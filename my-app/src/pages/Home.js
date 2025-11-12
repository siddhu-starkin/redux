import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEmployee } from '../context/EmployeeContext';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import {
  Container,
  Box,
  Typography,
  Button,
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
  Add as AddIcon,
  Logout as LogoutIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

function Home() {
  const navigate = useNavigate();
  const theme = useTheme();
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useEmployee();
  const [currentUser, setCurrentUser] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [employeeToEdit, setEmployeeToEdit] = useState(null);
  const [editFormData, setEditFormData] = useState({
    name: '',
    position: '',
    department: '',
    email: '',
    salary: ''
  });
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
    console.log('Employees:', employees);
  }, [navigate]);


  const handleDeleteClick = useCallback((id) => {
    setEmployeeToDelete(id);
    setShowDeleteDialog(true);
  }, []);

  const handleDeleteConfirm = () => {
    if (employeeToDelete) {
      deleteEmployee(employeeToDelete);
      setSnackbar({ open: true, message: 'Employee deleted successfully!', severity: 'success' });
      setShowDeleteDialog(false);
      setEmployeeToDelete(null);
    }
  };

  const handleEdit = useCallback((employee) => {
    setEmployeeToEdit(employee);
    setEditFormData({
      name: employee.name,
      position: employee.position,
      department: employee.department,
      email: employee.email,
      salary: employee.salary
    });
    setShowEditDialog(true);
  }, []);

  const handleEditChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveEdit = () => {
    if (employeeToEdit) {
      updateEmployee({ id: employeeToEdit.id, data: editFormData });
      setSnackbar({ open: true, message: 'Employee updated successfully!', severity: 'success' });
      setShowEditDialog(false);
      setEmployeeToEdit(null);
      setEditFormData({
        name: '',
        position: '',
        department: '',
        email: '',
        salary: ''
      });
    }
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

  // AG Grid column definitions
  const columnDefs = useMemo(() => [
    { 
      field: 'id', 
      headerName: 'ID', 
      width: 80, 
      sortable: true, 
      filter: true,
      pinned: 'left',
      lockPosition: true
    },
    { 
      field: 'name', 
      headerName: 'Name', 
      width: 200, 
      sortable: true, 
      filter: true,
      editable: true
    },
    { 
      field: 'position', 
      headerName: 'Position', 
      width: 180, 
      sortable: true, 
      filter: true,
      editable: true
    },
    { 
      field: 'department', 
      headerName: 'Department', 
      width: 150, 
      sortable: true, 
      filter: true,
      editable: true
    },
    { 
      field: 'email', 
      headerName: 'Email', 
      width: 220, 
      sortable: true, 
      filter: true,
      editable: true
    },
    { 
      field: 'salary', 
      headerName: 'Salary', 
      width: 150, 
      sortable: true, 
      filter: true,
      editable: true
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      filter: false,
      pinned: 'right',
      lockPosition: true,
      cellRenderer: (params) => {
        return (
          <Stack direction="row" spacing={1} justifyContent="center" sx={{ py: 1 }}>
            <IconButton
              color="primary"
              size="small"
              onClick={() => handleEdit(params.data)}
              title="Edit"
            >
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
              color="error"
              size="small"
              onClick={() => handleDeleteClick(params.data.id)}
              title="Delete"
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Stack>
        );
      }
    }
  ], [handleEdit, handleDeleteClick]);

  const defaultColDef = useMemo(() => ({
    resizable: true,
    sortable: true,
    filter: true,
    flex: 1,
    minWidth: 100
  }), []);

  const onCellValueChanged = useCallback((params) => {
    if (params.oldValue !== params.newValue) {
      updateEmployee({ 
        id: params.data.id, 
        data: { [params.colDef.field]: params.newValue } 
      });
      setSnackbar({ open: true, message: 'Employee updated successfully!', severity: 'success' });
    }
  }, [updateEmployee]);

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

        <Box sx={{ width: '100%', height: '600px', border: '1px solid #e0e0e0', borderRadius: 1, overflow: 'hidden' }}>
          <div
            className="ag-theme-alpine"
            style={{
              height: '600px',
              width: '100%'
            }}
          >
            <AgGridReact
              rowData={employees || []}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              onCellValueChanged={onCellValueChanged}
              animateRows={true}
              rowSelection="single"
              pagination={true}
              paginationPageSize={10}
              suppressCellFocus={false}
              domLayout="normal"
            />
          </div>
        </Box>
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

      {/* Edit Employee Dialog */}
      <Dialog open={showEditDialog} onClose={() => setShowEditDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Edit Employee
          <IconButton
            aria-label="close"
            onClick={() => setShowEditDialog(false)}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Full Name"
            name="name"
            type="text"
            fullWidth
            variant="outlined"
            value={editFormData.name}
            onChange={handleEditChange}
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
            value={editFormData.position}
            onChange={handleEditChange}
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
            value={editFormData.department}
            onChange={handleEditChange}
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
            value={editFormData.email}
            onChange={handleEditChange}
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
            value={editFormData.salary}
            onChange={handleEditChange}
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowEditDialog(false)}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained">Save Changes</Button>
        </DialogActions>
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
