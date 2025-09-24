// src/App.jsx
import React, { useEffect, useState, useMemo } from 'react'
import { fetchUsers, createUser, updateUser, deleteUser } from './api'
import UserTable from './components/UserTable'
import UserFormModal from './components/UserFormModal'
import FilterPopup from './components/FilterPopup'
import Pagination from './components/Pagination'

function splitName(name = '') {
  const parts = name.split(' ')
  return { firstName: parts[0] || '', lastName: parts.slice(1).join(' ') }
}

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [page, setPage] = useState(1)
  const [perPage, setPerPage] = useState(10)

  const [search, setSearch] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [filters, setFilters] = useState({})

  const [sortBy, setSortBy] = useState('id')
  const [sortDir, setSortDir] = useState('asc')

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  // Fetch users from API
  useEffect(() => {
    setLoading(true)
    fetchUsers()
      .then(data => {
        const mapped = data.map(u => {
          const nm = splitName(u.name || '')
          return {
            id: u.id,
            firstName: nm.firstName,
            lastName: nm.lastName,
            email: u.email,
            department: (u.company && u.company.bs) || '',
          }
        })
        setUsers(mapped)
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  // Filtering, search, sorting
  const processed = useMemo(() => {
    let arr = [...users]

    if (search.trim()) {
      const s = search.toLowerCase()
      arr = arr.filter(u =>
        [u.firstName, u.lastName, u.email, u.department]
          .join(' ')
          .toLowerCase()
          .includes(s)
      )
    }

    if (filters) {
      if (filters.firstName)
        arr = arr.filter(u =>
          u.firstName.toLowerCase().includes(filters.firstName.toLowerCase())
        )
      if (filters.lastName)
        arr = arr.filter(u =>
          u.lastName.toLowerCase().includes(filters.lastName.toLowerCase())
        )
      if (filters.email)
        arr = arr.filter(u =>
          u.email.toLowerCase().includes(filters.email.toLowerCase())
        )
      if (filters.department)
        arr = arr.filter(u =>
          u.department.toLowerCase().includes(filters.department.toLowerCase())
        )
    }

    arr.sort((a, b) => {
      const A = (a[sortBy] || '').toString().toLowerCase()
      const B = (b[sortBy] || '').toString().toLowerCase()
      if (A < B) return sortDir === 'asc' ? -1 : 1
      if (A > B) return sortDir === 'asc' ? 1 : -1
      return 0
    })

    return arr
  }, [users, search, filters, sortBy, sortDir])

  const total = processed.length
  const paginated = processed.slice((page - 1) * perPage, page * perPage)

  function handleAddClick() {
    setEditing(null)
    setFormOpen(true)
  }
  function handleEdit(u) {
    setEditing(u)
    setFormOpen(true)
  }

  async function handleCreate(data) {
    try {
      setLoading(true)
      const res = await createUser({
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        company: { bs: data.department },
      })
      const newUser = {
        ...data,
        id: res.id || `l${Date.now()}`,
        _localId: `l${Date.now()}`,
      }
      setUsers(prev => [newUser, ...prev])
      setFormOpen(false)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSave(data) {
    const id = editing.id
    try {
      setLoading(true)
      await updateUser(id, {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        company: { bs: data.department },
      })
      setUsers(prev =>
        prev.map(u => (u.id === id ? { ...u, ...data } : u))
      )
      setFormOpen(false)
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(u) {
    if (!confirm(`Delete user ${u.firstName} ${u.lastName}?`)) return
    try {
      setLoading(true)
      await deleteUser(u.id)
      setUsers(prev =>
        prev.filter(x => x.id !== u.id && x._localId !== u._localId)
      )
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  function handleSort(field, dir) {
    setSortBy(field)
    setSortDir(dir)
  }

  return (
    <div className="app">
      <header>
        <h1>Users (CrediKhaata Demo)</h1>
        <div className="controls">
          <input
            placeholder="Search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button onClick={() => setFilterOpen(true)}>Filters</button>
          <button onClick={handleAddClick}>Add User</button>
        </div>
      </header>

      {error && (
        <div className="error">
          {error} <button onClick={() => setError(null)}>x</button>
        </div>
      )}
      {loading && <div className="loading">Loading...</div>}

      <UserTable
        users={paginated}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onSort={handleSort}
        sortBy={sortBy}
        sortDir={sortDir}
      />

      <Pagination
        total={total}
        page={page}
        perPage={perPage}
        onChangePage={p => setPage(p)}
        onChangePerPage={n => {
          setPerPage(n)
          setPage(1)
        }}
      />

      <UserFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        initial={editing}
        onSubmit={editing ? handleSave : handleCreate}
      />

      <FilterPopup
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        initial={filters}
        onApply={f => {
          setFilters(f)
          setFilterOpen(false)
          setPage(1)
        }}
      />

      <footer style={{ marginTop: 20 }}>
        <small>
          Data from JSONPlaceholder. Add/Edit/Delete are simulated — local state
          is updated to reflect actions.
        </small>
      </footer>
    </div>
  )
}
