// src/components/FilterPopup.jsx
import React, { useState, useEffect } from 'react'

export default function FilterPopup({ open, onClose, initial, onApply }) {
  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
  })

  useEffect(() => {
    if (initial) {
      setValues({
        firstName: initial.firstName || '',
        lastName: initial.lastName || '',
        email: initial.email || '',
        department: initial.department || '',
      })
    }
  }, [initial, open])

  if (!open) return null

  function handleChange(e) {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
  }

  function handleApply() {
    onApply(values)
  }

  function handleClear() {
    setValues({ firstName: '', lastName: '', email: '', department: '' })
    onApply({})
  }

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h2>Filter Users</h2>

        <div className="form-group">
          <label>First Name</label>
          <input
            name="firstName"
            value={values.firstName}
            onChange={handleChange}
            placeholder="Enter first name"
          />
        </div>

        <div className="form-group">
          <label>Last Name</label>
          <input
            name="lastName"
            value={values.lastName}
            onChange={handleChange}
            placeholder="Enter last name"
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            value={values.email}
            onChange={handleChange}
            placeholder="Enter email"
          />
        </div>

        <div className="form-group">
          <label>Department</label>
          <input
            name="department"
            value={values.department}
            onChange={handleChange}
            placeholder="Enter department"
          />
        </div>

        <div className="actions">
          <button onClick={handleApply}>Apply</button>
          <button onClick={handleClear}>Clear</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>

      <style>{`
        .popup-overlay {
          position: fixed;
          top:0; left:0; right:0; bottom:0;
          background: rgba(0,0,0,0.4);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:1000;
        }
        .popup {
          background:#fff;
          padding:20px;
          border-radius:6px;
          width:300px;
          max-width:90%;
          box-shadow:0 2px 8px rgba(0,0,0,0.2);
        }
        .form-group {
          margin-bottom:12px;
          display:flex;
          flex-direction:column;
        }
        .form-group label {
          font-size: 0.9rem;
          margin-bottom: 4px;
        }
        .form-group input {
          padding:6px;
          font-size:1rem;
        }
        .actions {
          display:flex;
          justify-content: space-between;
          margin-top: 15px;
        }
        .actions button {
          padding:6px 12px;
          cursor:pointer;
        }
      `}</style>
    </div>
  )
}
