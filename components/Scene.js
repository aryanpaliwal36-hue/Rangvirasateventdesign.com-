'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useMemo,useRef} from 'react';
function Drift({count,color,size,petal}){
 const g=useRef();
 const p=useMemo(()=>Array.from({length:count},()=>[(Math.random()-.5)*12,(Math.random()-.5)*8,(Math.random()-.5)*4,Math.random()*6]),[count]);
 useFrame((s,d)=>{g.current.children.forEach((m,i)=>{m.position.y-=Math.min(d,.05)*(petal?.45:-.15);m.position.x+=Math.sin(s.clock.elapsedTime+p[i][3])*.002;if(Math.abs(m.position.y)>4)m.position.y=-Math.sign(m.position.y)*4;if(petal){m.rotation.x+=d;m.rotation.z+=d*.4}});g.current.rotation.y+=(s.pointer.x*.12-g.current.rotation.y)*.04});
 return <group ref={g}>{p.map((v,i)=><mesh key={i} position={v.slice(0,3)} scale={petal?[1,.6,1]:1}><circleGeometry args={[size,8]}/><meshBasicMaterial color={color} side={2} transparent opacity={.85}/></mesh>)}</group>}
export default function Scene(){return <Canvas className="!absolute inset-0 !pointer-events-none" dpr={[1,1.5]} camera={{position:[0,0,6]}} eventSource={typeof document!=='undefined'?document.body:undefined} eventPrefix="client"><Drift petal count={28} color="#fffdf4" size={.08}/><Drift count={90} color="#d9a63d" size={.018}/></Canvas>}
