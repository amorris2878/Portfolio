import React from 'react'


export default function ProjectCard({title, desc, tags, image}){
return (
<article className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition p-0">
{image && <img src={image} alt={title} className="w-full h-40 object-cover" />}
<div className="p-4">
<h3 className="font-semibold">{title}</h3>
<p className="mt-2 text-sm text-slate-600">{desc}</p>
<div className="mt-3 flex gap-2 flex-wrap">
{tags?.map(t => (<span key={t} className="text-xs px-2 py-1 border rounded">{t}</span>))}
</div>
</div>
</article>
)
}