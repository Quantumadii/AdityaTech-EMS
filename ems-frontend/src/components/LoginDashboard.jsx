import React, { useState, useEffect } from 'react';
import EmployeeCard from './EmployeeCard';
import Sidebar from './Sidebar';

export default function LoginDashboard({ role, email }) {
  const [employees, setEmployees] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetchEmployees = () => {
    fetch('http://localhost:5000/api/employees').then(res => res.json()).then(data => setEmployees(data));
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleUpdate = async (id, updatedData) => {
    await fetch(`http://localhost:5000/api/update/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    });
    setSelected(null);
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete record?")) {
      await fetch(`http://localhost:5000/api/delete/${id}`, { method: 'DELETE' });
      setSelected(null);
      fetchEmployees();
    }
  };

  const filteredData = role === 'admin' ? employees : employees.filter(emp => emp.email === email);

  return (
    <div className="container py-5">
      <div className="row">
        {filteredData.map(emp => <EmployeeCard key={emp.id} employee={emp} onOpen={setSelected} />)}
      </div>
      <Sidebar employee={selected} onClose={() => setSelected(null)} onDelete={handleDelete} onUpdate={handleUpdate} role={role} />
    </div>
  );
}