import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import {
  Container,
  Box,
  Typography,
  Button,
  AppBar,
  Toolbar,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';

function Home() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [rowData, setRowData] = useState([]); 
  const [openDialog, setOpenDialog] = useState(false); // State for dialog
  const [newEmployee, setNewEmployee] = useState({
    employeeName: '',
    contactNumber: '',
    age: '',
    job: ''
  });
  const gridRef = useRef();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      navigate('/');
    } else {
      setCurrentUser(user);
    }
  }, [navigate]);

  useEffect(() => {
    fetch('http://localhost:8080/employees')
      .then(result => {
        if (!result.ok) {
          throw new Error(`HTTP error! status: ${result.status}`);
        }
        console.log(result);
        return result.json();
      })
      .then(data => {
        console.log("Fetched employees:", data);
        setRowData(data);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  const onExportClick = () => {
    gridRef.current.api.exportDataAsCsv({
      fileName: 'space-missions.csv',
    });
  };

  const handleDialogOpen = () => {
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setNewEmployee({
      employeeName: '',
      contactNumber: '',
      age: '',
      job: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEmployee((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddEmployee = async () => {
    try {
      const response = await fetch('http://localhost:8080/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          id: rowData.length+1,
          employeeName: newEmployee.employeeName,
          contactNumber: newEmployee.contactNumber,
          age: parseInt(newEmployee.age, 10),
          job: newEmployee.job
        })
      });

      if (response.ok) {
        // Optionally, fetch the updated list from the backend:
        const updated = await fetch('http://localhost:8080/employees');
        const data = await updated.json();
        setRowData(data);
        handleDialogClose();
      } else {
        alert('Failed to add employee');
      }
    } catch (error) {
      alert('Error adding employee');
    }
  };

  const columnDefs = useMemo(() => [
    { field: "id", sortable: true, filter: true },
    { field: "employeeName", sortable: true, filter: true },
    { field: "contactNumber", sortable: true, filter: true },
    { field: "age", sortable: true, filter: true },
    { field: "job", sortable: true, filter: true }
  ], []);

  const defaultColDef = useMemo(() => ({
    resizable: true,
    flex: 1,
    minWidth: 120
  }), []);
  
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Space Mission Data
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

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Mission Details
          </Typography>
          <Box>
            <Button variant="contained" onClick={handleDialogOpen} sx={{ mr: 2 }}>
              Add Employee
            </Button>
            <Button variant="contained" onClick={onExportClick}>
              Export to Excel
            </Button>
          </Box>
        </Box>

        <Box sx={{ width: '100%', height: '70vh', border: '1px solid #e0e0e0', borderRadius: 1, overflow: 'hidden' }}>
          <div
            className="ag-theme-alpine"
            style={{
              height: '100%',
              width: '100%'
            }}
          >
            <AgGridReact
              ref={gridRef}
              rowData={rowData}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              animateRows={true}
              rowSelection="single"
              pagination={true}
              paginationPageSize={20}
              suppressCellFocus={false}
              domLayout="normal"
            />
          </div>
        </Box>
      </Container>

      {/* Add Employee Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose}>
        <DialogTitle>Add Employee</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Employee Name"
            name="employeeName"
            fullWidth
            value={newEmployee.employeeName}
            onChange={handleInputChange}
          />
          <TextField
            margin="dense"
            label="Contact Number"
            name="contactNumber"
            fullWidth
            value={newEmployee.contactNumber}
            onChange={handleInputChange}
          />
          <TextField
            margin="dense"
            label="Age"
            name="age"
            fullWidth
            value={newEmployee.age}
            onChange={handleInputChange}
          />
          <TextField
            margin="dense"
            label="Job"
            name="job"
            fullWidth
            value={newEmployee.job}
            onChange={handleInputChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Cancel</Button>
          <Button onClick={handleAddEmployee} variant="contained" color="primary">
            Add
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Home;
