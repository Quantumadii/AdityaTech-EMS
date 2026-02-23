import React from 'react';

export default function EmployeeCard({ employee, onOpen }) {
  return (
    <div className="col-lg-3 col-md-6 mb-4">
      <div className="emp-card p-4 text-center h-100" onClick={() => onOpen(employee)}>
        <div className="bg-primary text-white py-1 mb-3 shadow-sm">
          <small className="fw-bold" style={{ fontSize: '0.8rem' }}>
            AdityaTech
          </small>
        </div>
        <img src={employee.image} className="emp-img mb-3 shadow-sm" alt={employee.name} />
        <h5 className="fw-bold mb-1">{employee.name}</h5>
        <p className="text-muted small mb-2">{employee.designation}</p>
        <span className="badge bg-light text-primary border">{employee.empId}</span>
        <div className="mt-2 small text-muted">{employee.email}</div>
      </div>
    </div>
  );
}