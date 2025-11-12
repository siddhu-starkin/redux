import React, { createContext, useContext, useState } from 'react';

const EmployeeContext = createContext();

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

export const EmployeeProvider = ({ children }) => {
  const [state, setState] = useState(initialState);

  const addEmployee = (employee) => {
    setState((prevState) => ({
      ...prevState,
      employees: [...prevState.employees, employee]
    }));
  };

  const updateEmployee = ({ id, data }) => {
    setState((prevState) => ({
      ...prevState,
      employees: prevState.employees.map((emp) =>
        emp.id === id ? { ...emp, ...data } : emp
      )
    }));
  };

  const deleteEmployee = (id) => {
    setState((prevState) => ({
      ...prevState,
      employees: prevState.employees.filter((emp) => emp.id !== id)
    }));
  };

  const value = {
    employees: state.employees,
    addEmployee,
    updateEmployee,
    deleteEmployee
  };

  return (
    <EmployeeContext.Provider value={value}>
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployee = () => {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error('useEmployee must be used within an EmployeeProvider');
  }
  return context;
};

