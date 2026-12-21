'use client';
import {useState} from 'react';
const F=[['name','Your Name','text','Enter your name'],['phone','Phone Number','tel','+91 Enter your number'],['email','Email Address','email','Enter your email'],['type','Event Type'],['date','Event Date','date'],['location','Event Location','text','Enter location']];
export default function Enquiry(){const [e,setE]=useState({}),[link,setLink]=useState('');
 function send(ev){ev.preventDefault();const v=Object.fromEntries(new FormData(ev.target)),x={};
  F.forEach(([k,l])=>{if(!v[k].trim())x[k]=`Add ${l.toLowerCase()}`});
  if(v.phone&&!/^(\+?91)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g,'')))x.phone='Enter a 10-digit Indian mobile number';
  if(v.email&&!/^\S+@\S+\.\S+$/.test(v.email))x.email='Enter an email like name@example.com';
  const t=new Date();t.setMinutes(t.getMinutes()-t.getTimezoneOffset());
  if(v.date&&v.date<t.toISOString().slice(0,10))x.date='Choose today or a later date';
  setE(x);if(Object.keys(x).length){setLink('');return}
  const url='https://wa.me/917014435166?text='+encodeURIComponent(Object.entries(v).map(([k,y])=>`${k}: ${y}`).join('\n'));setLink(url);window.open(url,'_blank','noopener')}
 return <form noValidate onSubmit={send} className="grid sm:grid-cols-2 gap-4 bg-white/50 border border-champagne rounded-2xl p-6 shadow-xl">
  {F.map(([k,l,t,p])=><label key={k}>{l} *{k==='type'?<select name={k} className="field"><option value="">Select event type</option>{['Wedding','Destination wedding','Sangeet','Reception','Corporate event','Other'].map(o=><option key={o}>{o}</option>)}</select>:<input name={k} type={t} placeholder={p} className="field"/>}{e[k]&&<span role="alert" className="text-red-700 text-base">{e[k]}</span>}</label>)}
  <label className="sm:col-span-2">Tell Us More<textarea name="requirements" rows="3" className="field" placeholder="Ideas, guest size, theme or special requests"/></label>
  <button className="btn sm:col-span-2 justify-self-center">Send on WhatsApp →</button>
  {link&&<p role="status" className="sm:col-span-2 text-center">Press send in WhatsApp to finish. <a className="underline" href={link} target="_blank" rel="noopener">Open WhatsApp</a></p>}
 </form>}
