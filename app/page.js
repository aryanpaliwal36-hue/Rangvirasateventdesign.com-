import Petals from '@/components/Petals';
import {Cards,Head,Cta} from '@/components/Ui';
import {services} from '@/lib/data';
export default function Home(){return <>
 <section data-hero className="relative grid md:grid-cols-[2fr_3fr] items-center overflow-hidden">
  <div className="px-6 md:pl-12 py-8 z-10"><p className="tracking-[.2em] text-sm">WEDDINGS | EVENTS | EXPERIENCES</p><h1 className="text-4xl lg:text-6xl my-6 leading-tight">CRAFTING EXTRAORDINARY CELEBRATIONS</h1><p className="italic text-2xl mb-8">Bespoke wedding &amp; event design, planned with creativity, executed with precision.</p><a href="/portfolio" className="btn">EXPLORE OUR WORK →</a></div>
  <div className="overflow-hidden h-[70vh] md:h-[88vh]"><img data-walk src="/img/hero.jpg" alt="Lit entrance of carved Mughal arches with chandeliers" className="w-full h-full object-cover"/></div>
  <Petals/>
 </section>
 <Head k="What we do" t="Our Services" s="Designed around your celebration"/><Cards items={services}/><Cta>Plan your celebration</Cta></>}
