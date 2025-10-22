import React from 'react'
import ProjectCard from '../components/ProjectCard'


export default function Projects(){
const items = [] // populate later
return (
<div>
<h1 className="text-3xl font-bold mb-6">Projects</h1>
{items.length === 0 ? (
<p className="text-slate-600">No projects yet — add your project components to <code>src/pages/Projects.jsx</code>.</p>
) : (
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{items.map(i => <ProjectCard key={i.title} {...i} />)}
</div>
)}
</div>
)
}