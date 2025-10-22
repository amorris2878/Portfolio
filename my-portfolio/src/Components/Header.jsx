import React from 'react'
import { Link, NavLink } from 'react-router-dom'


export default function Header(){
return (
<header className="w-full border-b bg-white">
<div className="container mx-auto flex items-center justify-between py-4">
<Link to="/" className="text-lg font-semibold">Abby Morris</Link>
<nav className="flex gap-4 items-center">
<NavLink to="/projects" className={({isActive}) => isActive ? 'text-accent font-medium' : ''}>Projects</NavLink>
<NavLink to="/about" className={({isActive}) => isActive ? 'text-accent font-medium' : ''}>About</NavLink>
<NavLink to="/contact" className={({isActive}) => isActive ? 'text-accent font-medium' : ''}>Contact</NavLink>
</nav>
</div>
</header>
)
}