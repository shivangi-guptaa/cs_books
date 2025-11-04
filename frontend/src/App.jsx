import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Books from './pages/Books'
import BookDetail from './pages/BookDetail'
import Subscribe from './pages/Subscribe'
import Nav from './components/Nav'
import AdminDashboard from "./pages/adminDashboard";
import MyProfile from "./pages/myProfile";



export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="container mx-auto px-4 py-8 flex-1">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/signup' element={<Register/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/books' element={<Books/>} />
          <Route path='/books/:id' element={<BookDetail/>} />
          <Route path='/subscribe' element={<Subscribe/>} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<MyProfile />} />


        </Routes>
      </main>
      <footer className="bg-white/60 border-t py-4">
        <div className="container mx-auto px-4 text-center text-sm text-gray-600">© {new Date().getFullYear()} MCA Books — Built with ♥ for students</div>
      </footer>
    </div>
  )
}
