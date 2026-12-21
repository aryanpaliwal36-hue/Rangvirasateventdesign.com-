import {Head,Cta} from '@/components/Ui';
export const metadata={title:'About Us'};
const story=[['Our vision','To design celebrations that bring people together and stay with them for a lifetime.'],['Our philosophy','Tradition is the starting point. Every arch, flower and lamp should belong to your family’s story.'],['The creative journey','A passion for creativity, aesthetics and hospitality grew into a studio that turns ideas into spaces.']];
export default function P(){return <><Head k="Our Founder" t="Meet Our Founder" s="The vision behind Rangvirasat"/>
 <section className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto px-5 items-center">
  <div data-reveal className="card rounded-t-full border-4 border-champagne p-3"><img src="/img/founder.jpg" alt="Aryan Paliwal" className="rounded-t-full w-full"/></div>
  <div data-reveal className="text-center"><h2 className="title">Aryan Paliwal</h2><p className="italic">Founder &amp; Creative Director</p><blockquote className="italic text-3xl my-6">“Creating unforgettable moments, one celebration at a time.”</blockquote><p>Hello! I’m Aryan Paliwal, the Founder of Rangvirasat. With a deep passion for creativity, aesthetics and exceptional hospitality, I started this journey to turn dreams into reality. Our vision is to design magical experiences that bring people together and create cherished memories for a lifetime.</p></div>
 </section>
 <div className="max-w-3xl mx-auto px-5 mt-12">{story.map(([h,t])=><div data-reveal key={h} className="border-l border-gold pl-6 py-4"><h3 className="text-3xl text-gold">{h}</h3><p>{t}</p></div>)}</div>
 <Cta>Let’s create your perfect celebration</Cta></>}
