'use client';
import {useRef,useState} from 'react';
const items=[['mandap','The Sacred Mandap','Wedding decor'],['mandap','Lakeside mandap concept','Destination weddings'],['carving','Carved floral panel','Traditional celebrations'],['urn','Heritage urn','Traditional celebrations'],['frame','Candelabra and floral frame','Modern luxury'],['stage','Twin-door artist stage','Stage designs'],['hero','Mughal arch walkway','Entrance installations'],['arch','Arch and lantern welcome','Entrance installations'],['bloom','Floral spheres','Wedding decor']];
const cats=['All',...new Set(items.map(i=>i[2]))];
export default function Gallery(){const [c,setC]=useState('All'),[a,setA]=useState(null),d=useRef();
 return <div className="max-w-6xl mx-auto px-5">
  <div className="flex flex-wrap justify-center gap-3 mb-8">{cats.map(x=><button key={x} aria-pressed={c===x} onClick={()=>setC(x)} className={`border border-gold rounded-full px-4 py-1 ${c===x?'bg-gold text-white':''}`}>{x}</button>)}</div>
  <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">{items.filter(i=>c==='All'||i[2]===c).map(i=><button key={i[1]} className="card block w-full mb-6 break-inside-avoid" onClick={()=>{setA(i);d.current.showModal()}}><img src={`/img/${i[0]}.jpg`} alt={i[1]} loading="lazy" className="w-full rounded-xl"/><span>{i[1]}</span></button>)}</div>
  <dialog ref={d} className="bg-ivory rounded-xl p-4 w-[min(92vw,900px)] backdrop:bg-ink/80">{a&&<><img src={`/img/${a[0]}.jpg`} alt={a[1]} className="max-h-[70vh] mx-auto"/><p className="text-center text-2xl">{a[1]}</p><p className="text-center text-gold">{a[2]}</p></>}<form method="dialog" className="text-center"><button className="btn mt-3">Close</button></form></dialog>
 </div>}
