import React from 'react'


export default function Pagination({ total, page, perPage, onChangePage, onChangePerPage }) {
const totalPages = Math.max(1, Math.ceil(total / perPage))
const pages = []
const start = Math.max(1, page - 2)
const end = Math.min(totalPages, page + 2)
for (let i = start; i <= end; i++) pages.push(i)


return (
<div className="pagination">
<div className="perpage">
<label>Show</label>
<select value={perPage} onChange={(e) => onChangePerPage(Number(e.target.value))}>
{[10,25,50,100].map(n=> <option key={n} value={n}>{n}</option>)}
</select>
</div>
<div className="pages">
<button disabled={page===1} onClick={()=>onChangePage(page-1)}>Prev</button>
{pages.map(p=> (
<button key={p} className={p===page? 'active': ''} onClick={()=>onChangePage(p)}>{p}</button>
))}
<button disabled={page===totalPages} onClick={()=>onChangePage(page+1)}>Next</button>
</div>
<div className="summary">{`Page ${page} of ${totalPages} (${total} items)`}</div>
</div>
)
}