'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useRef} from 'react';
const Mat=({c='#f3e3c3',m=.15})=><meshStandardMaterial color={c} metalness={m} roughness={.45}/>;
const C=({p,a,c,m,r})=><mesh position={p} rotation={r}><cylinderGeometry args={a}/><Mat c={c} m={m}/></mesh>;
function Model({drag}){
 const g=useRef();
 useFrame((_,d)=>{if(!drag.current.on)drag.current.y+=d*.2;g.current.rotation.y=drag.current.y});
 const six=[...Array(8)].map((_,i)=>(i+.5)*Math.PI/4);
 return <group ref={g} position={[0,-1.3,0]}>
  {[0,1,2].map(i=><C key={i} p={[0,i*.16,0]} a={[2.5-i*.2,2.5-i*.2,.16,8]} c={i%2?'#9e2b25':'#efe0c8'}/>)}
  {six.map(a=><group key={a} rotation={[0,a,0]}>
   <C p={[0,1.45,1.8]} a={[.09,.11,2.1,16]}/>
   {[...Array(9)].map((_,j)=><mesh key={j} position={[.35,2.4-j*.13,1.66]}><sphereGeometry args={[.055,10,10]}/><Mat c={j===8?'#b3261e':'#fff1c9'}/></mesh>)}
   <mesh position={[.69,2.05,1.66]} rotation={[0,.39,0]}><torusGeometry args={[.66,.055,8,32,Math.PI]}/><Mat c="#dcbc7a" m={.6}/></mesh>
  </group>)}
  <C p={[0,2.82,0]} a={[1.95,2.1,.3,8]}/><C p={[0,3.02,0]} a={[1.7,1.7,.1,8]} c="#c9973f" m={.7}/>
  <mesh position={[0,3.05,0]}><sphereGeometry args={[1.35,48,24,0,Math.PI*2,0,Math.PI/2]}/><Mat/></mesh>
  <C p={[0,4.6,0]} a={[0,.12,.5,16]} c="#c9973f" m={.8}/>
  <mesh position={[0,.65,0]}><boxGeometry args={[.7,.4,.5]}/><Mat c="#9e2b25"/></mesh>
 </group>}
export default function Mandap(){
 const drag=useRef({y:0,on:false,x:0});
 const stop=()=>drag.current.on=false;
 return <div className="h-[420px] md:h-[560px] cursor-grab touch-pan-y" aria-label="Rotatable 3D mandap model"
  onPointerDown={e=>{drag.current.on=true;drag.current.x=e.clientX}} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}
  onPointerMove={e=>{const d=drag.current;if(d.on){d.y+=(e.clientX-d.x)*.01;d.x=e.clientX}}}>
  <Canvas dpr={[1,1.5]} camera={{position:[0,1.6,7.2],fov:45}}><ambientLight intensity={1.3}/><directionalLight position={[4,6,5]} intensity={1.8}/><pointLight position={[0,.8,0]} color="#ffb84d" intensity={8}/><Model drag={drag}/></Canvas></div>}
