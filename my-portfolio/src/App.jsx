import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './Pages/Home.jsx'
import Projects from './Pages/Projects.jsx/index.js'
import About from './Pages/About.jsx/index.js'
import Contact from './Pages/Contact.jsx/index.js'


export default function App() {
return (
<div className="min-h-screen flex flex-col bg-white text-slate-900">
<Header />
<main className="flex-1 w-full px-6 md:px-10 py-10 flex justify-center">
<div className="container">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/projects" element={<Projects />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</div>
</main>
<Footer />
</div>
)
}