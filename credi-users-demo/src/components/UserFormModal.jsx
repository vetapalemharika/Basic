import React, { useState, useEffect } from 'react'


export default function UserFormModal({ open, onClose, onSubmit, initial }) {
const [form, setForm] = useState({ firstName:'', lastName:'', email:'', department:'' })
const [errors, setErrors] = useState({})


useEffect(()=> {
if (initial) {
setForm({
firstName: initial.firstName || '',
lastName: initial.lastName || '',
email: initial.email || '',
department: initial.department || '',
})
} else setForm({ firstName:'', lastName:'', email:'', department:'' })
}, [initial, open])


if (!open) return null


function validate() {
const e = {}
if (!form.firstName.trim()) e.firstName = 'Required'
if (!form.lastName.trim()) e.lastName = 'Required'
if (!form.email.trim()) e.email = 'Required'
else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = 'Invalid email'
return e
}


function handleSubmit() {
const e = validate()
setErrors(e)
if (Object.keys(e).length===0) onSubmit(form)
}


return (
<div className="modalOverlay">
<div className="modal">
<h3>{initial ? 'Edit user' : 'Add user'}</h3>
<label>First name<input value={form.firstName} onChange={(e)=>setForm({...form, firstName:e.target.value})} /></label>
{errors.firstName && <div className="err">{errors.firstName}</div>}
<label>Last name<input value={form.lastName} onChange={(e)=>setForm({...form, lastName:e.target.value})} /></label>
{errors.lastName && <div className="err">{errors.lastName}</div>}
<label>Email<input value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} /></label>
{errors.email && <div className="err">{errors.email}</div>}
<label>Department<input value={form.department} onChange={(e)=>setForm({...form, department:e.target.value})} /></label>
<div className="modalActions">
<button onClick={onClose}>Cancel</button>
<button onClick={handleSubmit}>{initial ? 'Save' : 'Create'}</button>
</div>
</div>
</div>
)
}