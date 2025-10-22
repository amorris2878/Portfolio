import React from 'react'


export default function Hero({title, subtitle, ctaText, ctaHref}){
return (
<section className="py-12 md:py-20">
<div className="container mx-auto text-center">
<h1 className="text-3xl md:text-5xl font-bold leading-tight">{title}</h1>
<p className="mt-4 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">{subtitle}</p>
{ctaText && (
<div className="mt-8">
<a href={ctaHref || '#projects'} className="inline-block px-6 py-3 rounded-md border font-medium hover:bg-slate-50">{ctaText}</a>
</div>
)}
</div>
</section>
)
}