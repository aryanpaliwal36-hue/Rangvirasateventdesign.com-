import {notFound} from 'next/navigation';
import {Head,Cta} from '@/components/Ui';
import Mandap3D from '@/components/Mandap3D';
import Petals from '@/components/Petals';
import {services} from '@/lib/data';
export const generateStaticParams=()=>services.map(({slug})=>({slug}));
export const generateMetadata=({params})=>{const s=services.find(x=>x.slug===params.slug);return{title:s?.name,description:s?.text}};
export default function P({params}){const s=services.find(x=>x.slug===params.slug);if(!s)notFound();return <>
 <div className="relative"><Head k={s.name} t={s.title} s={s.sub}/><p className="max-w-2xl mx-auto text-center px-5">{s.text}</p><Petals/></div>
 <img data-reveal src={`/img/${s.img}.jpg`} alt={s.name} className="mx-auto my-8 w-full max-w-4xl max-h-[80vh] object-contain"/>
 <ul className="grid grid-cols-2 md:grid-cols-4 max-w-4xl mx-auto text-center divide-x divide-champagne">{s.points.map(p=><li key={p} className="p-4">{p}</li>)}</ul>
 {s.slug==='wedding-mandap'&&<section><h2 className="title text-center mt-10">Turn the mandap</h2><p className="text-center">Drag sideways to view every side.</p><Mandap3D/></section>}
 <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto p-5">{s.more.map(m=><img data-reveal key={m} src={`/img/${m}.jpg`} alt={`${s.name} detail`} loading="lazy" className="card h-64 w-full object-cover rounded-xl"/>)}</div>
 <Cta>Discuss your {s.name.toLowerCase()}</Cta></>}
