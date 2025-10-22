import React from 'react'
import Hero from '../components/Hero'
import ProjectCard from '../Components/ProjectCard'


export default function Home(){
const sample = [
{title: 'Portfolio site', desc: 'A minimal portfolio using React + Vite', tags: ['React','Vite'], image: null},
{title: 'Restaurant POS (class project)', desc: 'Inventory + orders + accounts', tags: ['C++','Systems'], image: null}
]


return (
<div>
<Hero title={"Hi — I'm Abby"} subtitle={"Undergraduate software engineer building web apps and systems. This is a starting base for my portfolio that I can flesh out."} ctaText={'See projects'} ctaHref={'/projects'} />


<section className="mt-10">
<h2 className="text-2xl font-semibold mb-6">Projects</h2>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{sample.map(p => <ProjectCard key={p.title} {...p} />)}
</div>
</section>
</div>
)
}