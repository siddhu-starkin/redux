import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  employees: [
    { id: 1, name: 'John Doe', position: 'Software Engineer', department: 'Engineering', email: 'john.doe@company.com', salary: '$85,000' },
    { id: 2, name: 'Jane Smith', position: 'Product Manager', department: 'Product', email: 'jane.smith@company.com', salary: '$95,000' },
    { id: 3, name: 'Mike Johnson', position: 'UX Designer', department: 'Design', email: 'mike.johnson@company.com', salary: '$75,000' },
    { id: 4, name: 'Sarah Williams', position: 'Senior Developer', department: 'Engineering', email: 'sarah.williams@company.com', salary: '$100,000' },
    { id: 5, name: 'David Brown', position: 'Data Analyst', department: 'Analytics', email: 'david.brown@company.com', salary: '$70,000' },
    { id: 6, name: 'Emily Davis', position: 'HR Manager', department: 'Human Resources', email: 'emily.davis@company.com', salary: '$80,000' },
    { id: 7, name: 'Chris Wilson', position: 'Marketing Specialist', department: 'Marketing', email: 'chris.wilson@company.com', salary: '$65,000' },
    { id: 8, name: 'Amanda Taylor', position: 'DevOps Engineer', department: 'Engineering', email: 'amanda.taylor@company.com', salary: '$90,000' }
  ]
};

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    addEmployee: (state, action) => {
      state.employees.push(action.payload);
    },
    updateEmployee: (state, action) => {
      const index = state.employees.findIndex(emp => emp.id === action.payload.id);
      if (index !== -1) {
        state.employees[index] = { ...state.employees[index], ...action.payload.data };
      }
    },
    deleteEmployee: (state, action) => {
      state.employees = state.employees.filter(emp => emp.id !== action.payload);
    }
  }
});

export const { addEmployee, updateEmployee, deleteEmployee } = employeeSlice.actions;
export default employeeSlice.reducer;
