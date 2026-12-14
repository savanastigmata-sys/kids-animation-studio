import React from 'react';
import {AbsoluteFill,Audio,Sequence,interpolate,useCurrentFrame,staticFile} from 'remotion';
import story from '../input/story.json';

type SceneData=typeof story.scenes[number];
const sky:Record<string,string>={sunrise:'#75d8ff',garden:'#9ce7cf',forest:'#8bd8ff',rainbow:'#a8ddff',hill:'#ffbd86',magic:'#9b8de8'};
const Fox:React.FC<{mood:string;side?:number}> = ({mood,side=0}) => {
 const f=useCurrentFrame(); const bob=Math.sin(f/5+side)*15;
 return <svg viewBox="0 0 300 390" width="100%" height="100%" style={{overflow:'visible',filter:'drop-shadow(0 9px 4px #42635a55)'}}>
 <g transform={`translate(0 ${bob})`}>
 <path d="M65 115 L35 18 Q100 28 123 93Z" fill="#e98b35" stroke="#a95424" strokeWidth="7"/><path d="M235 115 L265 18 Q200 28 177 93Z" fill="#e98b35" stroke="#a95424" strokeWidth="7"/>
 <path d="M54 75 L48 39 L91 91Z M246 75 L252 39 L209 91Z" fill="#f7c2a4"/>
 <ellipse cx="150" cy="160" rx="112" ry="105" fill="#f39a43" stroke="#a95424" strokeWidth="7"/>
 <ellipse cx="150" cy="203" rx="72" ry="48" fill="#fff0dc"/>
 <ellipse cx="112" cy="154" rx="13" ry="19" fill="#382b2a"/><ellipse cx="188" cy="154" rx="13" ry="19" fill="#382b2a"/>
 <circle cx="116" cy="148" r="5" fill="white"/><circle cx="192" cy="148" r="5" fill="white"/>
 <ellipse cx="150" cy="187" rx="12" ry="9" fill="#57332d"/>
 <path d={mood==='wow'?'M132 211 Q150 236 168 211':mood==='sad'?'M132 225 Q150 205 168 225':'M132 211 Q150 232 168 211'} fill="none" stroke="#75423a" strokeWidth="6" strokeLinecap="round"/>
 <ellipse cx="88" cy="193" rx="18" ry="10" fill="#ffb4a5" opacity=".8"/><ellipse cx="212" cy="193" rx="18" ry="10" fill="#ffb4a5" opacity=".8"/>
 <path d="M105 260 Q150 235 195 260 L220 350 Q150 375 80 350Z" fill="#f39a43" stroke="#a95424" strokeWidth="7"/>
 <path d="M104 286 Q65 310 48 270 M196 286 Q235 310 252 270" stroke="#a95424" strokeWidth="22" fill="none" strokeLinecap="round"/>
 <ellipse cx="112" cy="354" rx="42" ry="18" fill="#fff0dc"/><ellipse cx="188" cy="354" rx="42" ry="18" fill="#fff0dc"/>
 <path d="M218 315 Q285 285 268 350 Q247 382 210 350" fill="#e98b35" stroke="#a95424" strokeWidth="7"/>
 </g></svg>;
};
const Bunny:React.FC<{mood:string;side?:number}> = ({mood,side=0}) => {
 const f=useCurrentFrame(); const bob=Math.sin(f/5+side)*13;
 return <svg viewBox="0 0 300 390" width="100%" height="100%" style={{overflow:'visible',filter:'drop-shadow(0 9px 4px #42635a55)'}}>
 <g transform={`translate(0 ${bob})`}>
 <ellipse cx="95" cy="65" rx="32" ry="83" fill="#8bd9c5" stroke="#4d9e8b" strokeWidth="7" transform="rotate(-13 95 65)"/><ellipse cx="205" cy="65" rx="32" ry="83" fill="#8bd9c5" stroke="#4d9e8b" strokeWidth="7" transform="rotate(13 205 65)"/>
 <ellipse cx="95" cy="67" rx="14" ry="57" fill="#f6a9bd"/><ellipse cx="205" cy="67" rx="14" ry="57" fill="#f6a9bd"/>
 <ellipse cx="150" cy="170" rx="112" ry="104" fill="#a5ead6" stroke="#4d9e8b" strokeWidth="7"/>
 <ellipse cx="113" cy="165" rx="12" ry="18" fill="#3c514b"/><ellipse cx="187" cy="165" rx="12" ry="18" fill="#3c514b"/>
 <circle cx="116" cy="159" r="5" fill="white"/><circle cx="190" cy="159" r="5" fill="white"/>
 <ellipse cx="150" cy="198" rx="10" ry="8" fill="#ef9eb0"/><path d={mood==='wow'?'M135 220 Q150 241 165 220':'M135 216 Q150 232 165 216'} stroke="#527d70" strokeWidth="6" fill="none" strokeLinecap="round"/>
 <ellipse cx="87" cy="205" rx="18" ry="10" fill="#ffb4c7" opacity=".8"/><ellipse cx="213" cy="205" rx="18" ry="10" fill="#ffb4c7" opacity=".8"/>
 <path d="M105 265 Q150 240 195 265 L218 350 Q150 375 82 350Z" fill="#a5ead6" stroke="#4d9e8b" strokeWidth="7"/>
 <path d="M105 290 Q65 320 48 278 M195 290 Q235 320 252 278" stroke="#4d9e8b" strokeWidth="22" fill="none" strokeLinecap="round"/>
 <ellipse cx="112" cy="355" rx="42" ry="18" fill="#d8fff3"/><ellipse cx="188" cy="355" rx="42" ry="18" fill="#d8fff3"/>
 </g></svg>;
};
const Scene:React.FC<{data:SceneData;index:number}> = ({data,index})=>{
 const f=useCurrentFrame(); const bg=sky[data.background]||sky.garden;
 const zoom=interpolate(f,[0,300],[1,1.12]); const bounce=Math.sin(f/7)*10;
 const props=['🌈','🫧','⭐','🦋','🎈','✨']; const prop=props[index%props.length];
 return <AbsoluteFill style={{background:`linear-gradient(180deg,${bg} 0%,#e8f9ff 67%,#8cda83 67%,#5dbb72 100%)`,overflow:'hidden'}}>
 <div style={{position:'absolute',inset:0,transform:`scale(${zoom})`}}>
 {Array.from({length:5},(_,i)=><div key={i} style={{position:'absolute',left:80+i*390,top:160+(i%2)*80,fontSize:85,opacity:.75}}>☁️</div>)}
 <div style={{position:'absolute',top:235,left:0,right:0,height:15,background:'#ffffff55'}}/>
 {Array.from({length:10},(_,i)=><div key={i} style={{position:'absolute',bottom:130+(i%3)*30,left:30+i*205,fontSize:55,transform:`rotate(${Math.sin(f/8+i)*12}deg)`}}>{['🌼','🌷','🌻','🍀'][i%4]}</div>)}
 <div style={{position:'absolute',right:120,top:210,fontSize:145,transform:`translateY(${bounce}px) rotate(${f%360}deg)`}}>{prop}</div>
 <div style={{position:'absolute',left:'8%',bottom:180,width:'38%',height:500}}><Fox mood={data.action}/></div>
 <div style={{position:'absolute',right:'8%',bottom:180,width:'38%',height:500}}><Bunny mood={data.action}/></div>
 </div>
 <div style={{position:'absolute',top:55,left:45,right:45,textAlign:'center',fontSize:34,fontWeight:900,color:'#fff',textShadow:'0 3px 7px #285b68'}}>PIKOLUMI WORLD</div>
 <div style={{position:'absolute',top:135,left:55,right:55,textAlign:'center',fontSize:72,fontWeight:1000,color:'#ffdf4e',letterSpacing:2,textShadow:'-4px -4px #fff,4px 4px #e56a48,0 8px 10px #376'}}> {data.title} </div>
 <div style={{position:'absolute',bottom:48,left:40,right:40,padding:'22px 28px',borderRadius:38,background:'#ffffffeb',textAlign:'center',fontSize:43,fontWeight:900,color:'#24566a',boxShadow:'0 8px 0 #4eaf9b'}}>{data.caption}</div>
 <div style={{position:'absolute',top:245,left:45,fontSize:30,fontWeight:900,color:'#fff',textShadow:'0 3px 6px #345'}}>{index+1} / 6</div>
 </AbsoluteFill>;
};
export const KidsStory:React.FC=()=> <AbsoluteFill style={{fontFamily:'Arial,sans-serif'}}><Audio src={staticFile('audio/narration.wav')} volume={1}/><Audio src={staticFile('audio/music.wav')} volume={0.12}/>{story.scenes.map((s,i)=><Sequence key={i} from={i*300} durationInFrames={300}><Scene data={s} index={i}/></Sequence>)}</AbsoluteFill>;
