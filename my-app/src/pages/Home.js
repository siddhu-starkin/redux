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
  Chip
} from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';

function Home() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [rowData, setRowData] = useState([]); 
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
    fetch('https://www.ag-grid.com/example-assets/space-mission-data.json')
      .then(result => {
        if (!result.ok) {
          throw new Error(`HTTP error! status: ${result.status}`);
        }
        return result.json();
      })
      .then(data =>setRowData(data))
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

  const columnDefs = useMemo(() => [
    { field: "mission", sortable: true, filter: true },
    { field: "company", sortable: true, filter: true },
    { field: "location", sortable: true, filter: true },
    { field: "date", sortable: true, filter: true },
    { field: "price", sortable: true, filter: true, valueFormatter: p => p.value ? '' + p.value.toLocaleString() : '' },
    { field: "successful", sortable: true, filter: true },
    { field: "rocket", sortable: true, filter: true }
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
          <Button variant="contained" onClick={onExportClick}>
            Export to Excel
          </Button>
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
    </Box>
  );
}

export default Home;
