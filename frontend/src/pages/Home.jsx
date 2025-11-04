import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="space-y-8">
      <section className="hero-bg rounded-3xl p-8 card flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-extrabold">Books, Notes & Interview Prep — Curated for MCA Students</h1>
          <p className="mt-4 text-gray-600">Structured notes, semester books, and handpicked interview material — subscribe to get full access.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/books" className="px-5 py-3 rounded-lg bg-primary text-white font-medium">Explore Books</Link>
            <Link to="/subscribe" className="px-5 py-3 rounded-lg border border-accent text-accent font-medium">Subscribe</Link>
          </div>
        </div>
        <motion.div className="w-48 h-48 rounded-2xl flex items-center justify-center bg-gradient-to-br from-white to-primary/10 shadow-lg"
          animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 6 }}>
          <BookOpen size={56} className="text-primary"/>
        </motion.div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="font-semibold">Curated Subjects</h3>
          <p className="text-sm text-gray-600 mt-2">Data Structures, DBMS, CN, AI, Java — organized for semester study.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold">Verified Uploads</h3>
          <p className="text-sm text-gray-600 mt-2">All books uploaded by admins verified for authenticity.</p>
        </div>
        <div className="card">
          <h3 className="font-semibold">Interview Material</h3>
          <p className="text-sm text-gray-600 mt-2">Practice questions and curated problem sets for placements.</p>
        </div>
      </section>
    </div>
  )
}
