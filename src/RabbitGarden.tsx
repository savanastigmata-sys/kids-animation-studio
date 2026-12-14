import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';

const Sky: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#8bdcff 0%,#d5f6ff 62%,#f5f9c7 100%)'}}>
    <div style={{position:'absolute',top:95,right:220,width:150,height:150,borderRadius:'50%',background:'#fff3a6',boxShadow:'0 0 65px #fff4b8'}} />
    {[0,1,2,3,4].map((n)=><div key={n} style={{position:'absolute',left:120+n*390,top:180+(n%2)*80,fontSize:72,opacity:.75}}>☁️</div>)}
    <div style={{position:'absolute',bottom:180,left:-100,width:1000,height:400,borderRadius:'50%',background:'#8bd17d'}} />
    <div style={{position:'absolute',bottom:140,right:-100,width:1100,height:430,borderRadius:'50%',background:'#68bd70'}} />
    <div style={{position:'absolute',bottom:0,width:'100%',height:270,background:'#8ed36d'}} />
  </AbsoluteFill>
);

const Rabbit: React.FC<{x:number; wave?:boolean}> = ({x,wave=false}) => {
  const f=useCurrentFrame();
  const bounce=Math.sin(f/8)*7;
  const ear=Math.sin(f/10)*5;
  return <div style={{position:'absolute',left:x,top:390+bounce,width:300,height:430,transform:'translateX(-50%)'}}>
    <svg viewBox="0 0 300 430" width="300" height="430">
      <ellipse cx="112" cy="82" rx="38" ry="91" fill="#fff" stroke="#b8a8a0" strokeWidth="7" transform={`rotate(-13 112 82)`}/>
      <ellipse cx="190" cy="75" rx="38" ry="96" fill="#fff" stroke="#b8a8a0" strokeWidth="7" transform={`rotate(${wave?8:13+ear/3} 190 75)`}/>
      <ellipse cx="112" cy="83" rx="17" ry="64" fill="#f7b9c9" transform="rotate(-13 112 83)"/>
      <ellipse cx="190" cy="77" rx="17" ry="68" fill="#f7b9c9" transform={`rotate(${wave?8:13+ear/3} 190 77)`}/>
      <ellipse cx="151" cy="205" rx="115" ry="112" fill="#fff" stroke="#b8a8a0" strokeWidth="7"/>
      <circle cx="112" cy="194" r="11" fill="#493b39"/><circle cx="190" cy="194" r="11" fill="#493b39"/>
      <ellipse cx="151" cy="221" rx="13" ry="10" fill="#f28da6"/>
      <path d="M151 230 Q137 248 124 235 M151 230 Q166 248 179 235" fill="none" stroke="#795c58" strokeWidth="6" strokeLinecap="round"/>
      <ellipse cx="151" cy="360" rx="83" ry="68" fill="#fff" stroke="#b8a8a0" strokeWidth="7"/>
      <path d="M86 315 Q40 350 57 390" fill="none" stroke="#b8a8a0" strokeWidth="18" strokeLinecap="round"/>
      <path d={wave?'M214 320 Q280 270 270 220':'M214 320 Q250 345 253 380'} fill="none" stroke="#b8a8a0" strokeWidth="22" strokeLinecap="round"/>
      <ellipse cx="100" cy="411" rx="48" ry="18" fill="#fff" stroke="#b8a8a0" strokeWidth="6"/>
      <ellipse cx="204" cy="411" rx="48" ry="18" fill="#fff" stroke="#b8a8a0" strokeWidth="6"/>
      <circle cx="63" cy="225" r="17" fill="#ffc3ce" opacity=".8"/><circle cx="239" cy="225" r="17" fill="#ffc3ce" opacity=".8"/>
    </svg>
  </div>;
};

const Flower: React.FC<{x:number;y:number;color:string}> = ({x,y,color}) => <div style={{position:'absolute',left:x,top:y,fontSize:56,color}}>✿</div>;
const Caption: React.FC<{children:string}> = ({children}) => {
  const f=useCurrentFrame();
  const opacity=interpolate(f,[0,12,80,95],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <div style={{position:'absolute',bottom:75,width:'100%',textAlign:'center',fontSize:58,fontWeight:800,color:'#fff',textShadow:'0 4px 8px #456',opacity,letterSpacing:1}}>{children}</div>;
};

const Scene: React.FC<{title:string; subtitle:string; rabbitX:number; flowers:boolean}> = ({title,subtitle,rabbitX,flowers}) => (
  <AbsoluteFill>
    <Sky/>
    {flowers && <>{Array.from({length:10},(_,i)=><Flower key={i} x={80+i*190} y={790+(i%3)*45} color={['#ffcf56','#ff8eae','#fff'][i%3]}/>)}</>}
    <Rabbit x={rabbitX} wave={title==='A new friend!'}/>
    <div style={{position:'absolute',left:120,top:710,fontSize:100}}>🦋</div>
    <div style={{position:'absolute',right:180,top:650,fontSize:90}}>🌼</div>
    <Caption>{subtitle}</Caption>
  </AbsoluteFill>
);

export const RabbitGarden: React.FC = () => {
  const frame=useCurrentFrame();
  const x1=interpolate(frame,[0,270],[380,850],{extrapolateRight:'clamp'});
  const x2=interpolate(frame,[270,540],[850,1100],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const x3=interpolate(frame,[540,899],[1100,1100],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{fontFamily:'Arial, sans-serif'}}>
    <Audio src={staticFile('audio/gentle-garden.wav')} volume={0.22}/>
    <Sequence from={0} durationInFrames={270}><Scene title="A little adventure" subtitle="A little rabbit loved to explore!" rabbitX={x1} flowers={false}/></Sequence>
    <Sequence from={270} durationInFrames={270}><Scene title="A magical garden" subtitle="One day, she found a magical garden!" rabbitX={x2} flowers={true}/></Sequence>
    <Sequence from={540} durationInFrames={360}><Scene title="A new friend!" subtitle="The garden was full of wonderful friends!" rabbitX={x3} flowers={true}/></Sequence>
    <div style={{position:'absolute',top:35,left:55,fontSize:28,fontWeight:700,color:'#fff',textShadow:'0 2px 5px #467'}}>LITTLE GARDEN STORIES</div>
  </AbsoluteFill>;
};