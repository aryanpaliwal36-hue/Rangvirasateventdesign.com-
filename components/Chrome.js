'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
const nav=[['/','Home'],['/about','About Us'],['/services','Services'],['/portfolio','Portfolio'],['/contact','Contact']];
export default function Chrome(){
 const path=usePathname(),[open,setOpen]=useState(false);
 useEffect(()=>{setOpen(false);gsap.registerPlugin(ScrollTrigger);
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.from(el,{opacity:0,y:50,rotateX:12,transformPerspective:900,duration:1,scrollTrigger:{trigger:el,start:'top 88%'}}));
   if(document.querySelector('[data-walk]'))gsap.to('[data-walk]',{scale:1.35,transformOrigin:'50% 65%',ease:'none',scrollTrigger:{trigger:'[data-hero]',start:'top top',end:'bottom top',scrub:1}});
  });
  return()=>mm.revert()},[path]);
 const on=h=>h==='/'?path==='/':path.startsWith(h);
 return <header className="relative z-30 flex items-center justify-between px-5 py-4 md:px-10">
  <Link href="/"><img src="/img/logo.jpg" alt="Rangvirasat home" className="w-24 md:w-36 mix-blend-multiply"/></Link>
  <button className="md:hidden border border-gold rounded-full px-4 py-2" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
  <nav className={`${open?'flex':'hidden'} md:flex absolute md:static top-full inset-x-0 flex-col md:flex-row items-center gap-5 md:gap-10 bg-ivory md:bg-transparent py-6 md:py-0`}>
   {nav.map(([h,l])=><Link key={h} href={h} className={`border-b-2 pb-1 transition hover:text-gold ${on(h)?'border-gold text-gold':'border-transparent'}`}>{l}</Link>)}
   <Link href="/contact" className="md:hidden btn">Enquire Now</Link></nav>
  <Link href="/contact" className="hidden md:block border border-gold rounded-full px-6 py-2 hover:bg-gold hover:text-white transition">Enquire Now →</Link>
 </header>}
