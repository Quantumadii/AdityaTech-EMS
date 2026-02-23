import React, { useState, useEffect } from 'react';

export default function Sidebar({ employee, onClose, onDelete, onUpdate, role }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    if (employee) {
      setEditData(employee);
      setIsEditing(false);
    }
  }, [employee]);

  if (!employee) return null;

  const handleChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onUpdate(employee.id, editData);
    setIsEditing(false);
  };

  return (
    <div className="sidebar-panel border-start shadow-lg">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold m-0">{isEditing ? 'Edit Profile' : 'Employee Details'}</h4>
        <button className="btn-close" onClick={onClose}></button>
      </div>
      <hr />

      <div className="text-center mb-4">
        <img src={employee.image} className="emp-img shadow-sm mb-2" alt="profile" />
        {!isEditing && <h5 className="fw-bold">{employee.name}</h5>}
      </div>

      <div className="sidebar-content">
        {[
          { label: 'Full Name', name: 'name', value: editData.name },
          { label: 'Employee ID', name: 'empId', value: editData.empId, readOnly: true },
          { label: 'Designation', name: 'designation', value: editData.designation },
          { label: 'Email', name: 'email', value: editData.email, readOnly: true },
          { label: 'Age', name: 'age', value: editData.age },
          { label: 'Blood Group', name: 'bloodGroup', value: editData.bloodGroup },
          { label: 'Address', name: 'address', value: editData.address, type: 'textarea' }
        ].map((field) => (
          <div className="mb-3" key={field.name}>
            <label className="small fw-bold text-muted d-block">{field.label}</label>
            {isEditing && !field.readOnly ? (
              field.type === 'textarea' ? (
                <textarea name={field.name} className="form-control form-control-sm" value={field.value} onChange={handleChange} />
              ) : (
                <input name={field.name} type="text" className="form-control form-control-sm" value={field.value} onChange={handleChange} />
              )
            ) : (
              <p className="border-bottom pb-1">{field.value || 'N/A'}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4">
        {role === 'employee' && (
          <>
            {!isEditing ? (
              <button className="btn btn-primary w-100 fw-bold" onClick={() => setIsEditing(true)}>
                Update Information
              </button>
            ) : (
              <div className="d-flex gap-2">
                <button className="btn btn-success flex-grow-1 fw-bold" onClick={handleSave}>Save</button>
                <button className="btn btn-secondary flex-grow-1 fw-bold" onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            )}
          </>
        )}

        {role === 'admin' && (
          <button className="btn btn-danger w-100 fw-bold" onClick={() => onDelete(employee.id)}>
            Delete Employee Record
          </button>
        )}
      </div>
    </div>
  );
}