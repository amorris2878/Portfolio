import React from 'react'


export default function Footer(){
return (
<footer className="w-full border-t">
<div className="container mx-auto py-6 text-sm text-center">© {new Date().getFullYear()} Abby Morris — Built with React + Vite</div>
</footer>
)
}