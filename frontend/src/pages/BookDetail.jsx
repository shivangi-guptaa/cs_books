import React, {useEffect, useState} from 'react'
import API from '../api'
import { useParams, useNavigate } from 'react-router-dom'

export default function BookDetail(){
  const { id } = useParams()
  const [book,setBook] = useState(null)
  const nav = useNavigate()
  useEffect(()=>{ API.get('/books/'+id).then(r=>setBook(r.data)).catch(()=>{}) },[id])
  const handleDownload = async () => {
    const token = localStorage.getItem('token')
    if(!token) return nav('/login')
    const resp = await fetch(`http://localhost:5000/api/books/${id}/download`, { headers: { Authorization: 'Bearer '+token } })
    if(resp.status === 403) return nav('/subscribe')
    if(!resp.ok) return alert('Download failed')
    const blob = await resp.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = book.title+'.pdf'; document.body.appendChild(a); a.click(); a.remove()
    window.URL.revokeObjectURL(url)
  }
  if(!book) return <div>Loading...</div>
  return (<div className="max-w-3xl mx-auto card">
    <div className="flex gap-6">
      <div className="w-40 h-56 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-xl">{(book.title||'B').charAt(0)}</div>
      <div className="flex-1">
        <h2 className="text-2xl font-semibold">{book.title}</h2>
        <p className="text-gray-600 mt-2">{book.description}</p>
        <div className="mt-4 flex gap-3">
          <button onClick={handleDownload} className="px-4 py-2 bg-primary text-white rounded-lg">Download (Subscribers)</button>
          <button className="px-4 py-2 border rounded-lg" onClick={()=>alert('Preview not implemented')}>Preview</button>
        </div>
      </div>
    </div>
  </div>)
}
