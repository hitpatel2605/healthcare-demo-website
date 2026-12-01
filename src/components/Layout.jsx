import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Layout() {
  const [open, setOpen] = useState(false); const location = useLocation();
  useEffect(() => { setOpen(false); }, [location.pathname]);
  return <div className="min-h-screen bg-slate-50 text-slate-900 pb-16 md:pb-0">
    <div className="bg-orange-500 px-4 py-2 text-center text-xs font-bold tracking-wide text-white">Need urgent support or unsure where to start? Call <a href={siteConfig.phoneHref} className="underline">{siteConfig.phone}</a>.</div>
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur"><div className="container flex h-20 items-center justify-between">
      <Link to="/" className="flex items-center gap-3" aria-label="Harbour Health Collective home"><span className="grid h-10 w-10 place-items-center rounded-xl bg-navy text-lg font-black text-white">HH</span><span className="hidden text-sm font-extrabold leading-tight text-navy sm:block">Harbour Health<br/><span className="font-medium text-slate-500">Collective</span></span></Link>
      <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">{['Services','About','Projects'].map(x=><NavLink key={x} to={'/'+x.toLowerCase()} className={({isActive})=>isActive?'navlink active':'navlink'}>{x}</NavLink>)}<Link to="/contact" className="btn btn-primary">Get a free quote <ArrowRight size={16}/></Link><a href={siteConfig.phoneHref} className="flex items-center gap-2 text-sm font-bold text-navy"><Phone size={17} className="text-orange-500"/>{siteConfig.phone}</a></nav>
      <div className="flex items-center gap-3 md:hidden"><a href={siteConfig.phoneHref} className="icon-button text-orange-500" aria-label="Call now"><Phone size={20}/></a><button className="icon-button" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
    </div>{open&&<nav className="border-t border-slate-200 bg-white px-4 py-5 md:hidden">{['Services','About','Projects','Contact'].map(x=><NavLink key={x} to={'/'+x.toLowerCase()} className="mobile-navlink">{x}</NavLink>)}<a href={siteConfig.phoneHref} className="btn btn-primary mt-3 w-full"><Phone size={17}/> Call {siteConfig.phone}</a></nav>}</header>
    <main><Outlet/></main>
    <footer className="bg-navy py-12 text-slate-300"><div className="container grid gap-10 md:grid-cols-3"><div><div className="mb-4 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-500 font-black text-white">HH</span><strong className="text-white">Harbour Health<br/>Collective</strong></div><p className="max-w-xs text-sm leading-6">A warm, fictional healthcare and wellness collective for everyday health, mental wellbeing and movement.</p></div><div><h3 className="mb-4 font-bold text-white">Talk with our team</h3><a className="mb-2 block text-2xl font-black text-white" href={siteConfig.phoneHref}>{siteConfig.phone}</a><a className="text-sm hover:text-white" href={'mailto:'+siteConfig.email}>{siteConfig.email}</a></div><div><h3 className="mb-4 font-bold text-white">Local care</h3><p className="text-sm leading-7">{siteConfig.suburbs.join(' · ')}</p><p className="mt-4 text-xs">ABN: {siteConfig.abn}<br/>Practitioner licence: {siteConfig.licence}</p></div></div><div className="container mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">© 2025 {siteConfig.name}. Demo website. Fictional business.</div></footer>
    <div className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 border-t border-slate-200 bg-white p-2 shadow-2xl md:hidden"><a href={siteConfig.phoneHref} className="btn btn-dark"><Phone size={17}/> Call</a><Link to="/contact" className="btn btn-primary"><ArrowRight size={17}/> Quote</Link></div>
  </div>
}
