import React from 'react'


export default function UserTable({ users, onEdit, onDelete, onSort, sortBy, sortDir }) {
function headerClick(field) {
if (sortBy === field) onSort(field, sortDir === 'asc' ? 'desc' : 'asc')
else onSort(field, 'asc')
}


return (
<div className="tableWrapper">
<table>
<thead>
<tr>
<th onClick={()=>headerClick('id')}>ID {sortBy==='id' ? (sortDir==='asc' ? '▲':'▼'): ''}</th>
<th onClick={()=>headerClick('firstName')}>First Name {sortBy==='firstName' ? (sortDir==='asc' ? '▲':'▼'): ''}</th>
<th onClick={()=>headerClick('lastName')}>Last Name {sortBy==='lastName' ? (sortDir==='asc' ? '▲':'▼'): ''}</th>
<th onClick={()=>headerClick('email')}>Email {sortBy==='email' ? (sortDir==='asc' ? '▲':'▼'): ''}</th>
<th onClick={()=>headerClick('department')}>Department {sortBy==='department' ? (sortDir==='asc' ? '▲':'▼'): ''}</th>
<th>Actions</th>
</tr>
</thead>
<tbody>
{users.map(u=> (
<tr key={u._localId||u.id}>
<td>{u.id || u._localId}</td>
<td>{u.firstName}</td>
<td>{u.lastName}</td>
<td>{u.email}</td>
<td>{u.department}</td>
<td>
<button onClick={()=>onEdit(u)}>Edit</button>
<button onClick={()=>onDelete(u)}>Delete</button>
</td>
</tr>
))}
{users.length===0 && (
<tr><td colSpan={6} style={{textAlign:'center'}}>No users found</td></tr>
)}
</tbody>
</table>
</div>
)
}