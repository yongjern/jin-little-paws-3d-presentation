"use client";

import { Dispatch, MutableRefObject, SetStateAction, useMemo, useState } from "react";
import { PaletteName, roomById, RoomId, rooms, SHOP, tour } from "@/data/shop";
import type { GroomingRoomId, Layers } from "./ShopScene";

type Mode="orbit"|"top"|"walk";
type Props={started:boolean;setStarted:(v:boolean)=>void;selected:RoomId|null;onSelect:(id:RoomId)=>void;onWalkHere:(id:RoomId)=>void;onClose:()=>void;hoveredRoom:RoomId|null;focusedFixture:string|null;mode:Mode;setMode:(m:Mode)=>void;resetView:()=>void;
  layers:Layers;setLayers:Dispatch<SetStateAction<Layers>>;hidden:Set<RoomId>;setHidden:Dispatch<SetStateAction<Set<RoomId>>>;isolated:RoomId|null;setIsolated:(v:RoomId|null)=>void;
  hoses:Record<GroomingRoomId,boolean>;toggleHose:(id:GroomingRoomId)=>void;
  palette:PaletteName;setPalette:(p:PaletteName)=>void;evening:boolean;setEvening:(v:boolean)=>void;light:number;setLight:(v:number)=>void;
  touring:boolean;setTouring:(v:boolean)=>void;tourIndex:number;setTourIndex:Dispatch<SetStateAction<number>>;paused:boolean;setPaused:(v:boolean)=>void;move:MutableRefObject<[number,number]>};

function MiniPlan({id}:{id:RoomId}){const r=roomById[id];return <div className="mini-plan" aria-label={`${r.name} location on plan`}><div className="plan-shell" style={{width:"auto",aspectRatio:SHOP.width/SHOP.length}}>{rooms.map(x=><i key={x.id} className={x.id===id?"hot":""} style={{left:`${((x.center[0]-x.size[0]/2)+SHOP.width/2)/SHOP.width*100}%`,top:`${((x.center[2]-x.size[1]/2)+SHOP.length/2)/SHOP.length*100}%`,width:`${x.size[0]/SHOP.width*100}%`,height:`${x.size[1]/SHOP.length*100}%`,background:x.id===id?x.color:undefined}}/>)}</div><span>ROOM FOCUS · LIVE PLAN</span></div>}

function Tutorial({close}:{close:()=>void}){return <div className="tutorial-back"><section className="tutorial" role="dialog" aria-modal="true" aria-labelledby="tutorial-title"><div className="eyebrow">QUICK ORIENTATION · 01</div><h2 id="tutorial-title">Explore every corner.</h2><p>This presentation turns the submitted floor plan into an estimated, editable 3D spatial model.</p><div className="tutorial-grid"><article><b>01</b><h3>Orbit the shop</h3><p>Drag to rotate, scroll to zoom, right-drag to pan.</p></article><article><b>02</b><h3>Select a room</h3><p>Choose a floor zone or use the room index.</p></article><article><b>03</b><h3>Walk and interact</h3><p>Use WASD or arrows, drag to look, double-click a room for information, and press P for a hamster.</p></article></div><button className="primary wide" onClick={close}>Enter presentation <span>→</span></button></section></div>}

function MainMenu({start,tour,help}:{start:()=>void;tour:()=>void;help:()=>void}){return <div className="main-menu" role="dialog" aria-modal="true" aria-labelledby="menu-title"><div className="menu-grain"/><section className="menu-copy"><div className="menu-logo"><i>•</i><span>THE JIN LITTLE PAWS CO.</span></div><div className="menu-kicker"><b>INTERACTIVE 3D</b><span>ARCHITECTURAL PRESENTATION</span></div><h1 id="menu-title">A little world,<br/><em>made for paws.</em></h1><p>Explore a plan-led reconstruction of the retail, grooming and hamster-hotel experience — room by room.</p><div className="menu-actions"><button className="menu-start" onClick={start}><span>Start exploring</span><b>→</b></button><button className="menu-tour" onClick={tour}>Play 13-stop tour</button></div>
  <div className="menu-links"><button className="menu-help" onClick={help}>How to navigate</button><a className="menu-help" href="/reference_floor_plan.png" target="_blank" rel="noopener" aria-label="Open floor plan PNG in a new tab">Open floor plan <span aria-hidden="true">↗</span></a></div>
  </section><aside className="menu-note"><small>PLAN STUDY / 2026</small><div><span>13</span><p>interactive<br/>spaces</p></div><div><span>03</span><p>viewing<br/>modes</p></div><p className="menu-disclaimer">Spatial dimensions are estimated from the submitted floor-plan image.</p></aside><div className="menu-index">01 — WELCOME</div></div>}

function Toggle({label,on,change}:{label:string;on:boolean;change:()=>void}){return <button className="toggle" role="switch" aria-checked={on} onClick={change}><span>{label}</span><i className={on?"on":""}/></button>}

function Joystick({move}:{move:MutableRefObject<[number,number]>}){const [dot,setDot]=useState<[number,number]>([0,0]);const update=(e:React.PointerEvent)=>{const b=e.currentTarget.getBoundingClientRect(),x=(e.clientX-(b.left+b.width/2))/(b.width/2),y=(e.clientY-(b.top+b.height/2))/(b.height/2),l=Math.max(1,Math.hypot(x,y));const v:[number,number]=[x/l,y/l];setDot([v[0]*26,v[1]*26]);move.current=[v[0],-v[1]]};const stop=()=>{setDot([0,0]);move.current=[0,0]};return <div className="joystick" aria-label="Movement joystick" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);update(e)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))update(e)}} onPointerUp={stop} onPointerCancel={stop}><i style={{transform:`translate(${dot[0]}px,${dot[1]}px)`}}/></div>}

export default function Hud(props:Props){
  const {started,setStarted,selected,onSelect,onWalkHere,onClose,hoveredRoom,focusedFixture,mode,setMode,resetView,layers,setLayers,hidden,setHidden,isolated,setIsolated,hoses,toggleHose,palette,setPalette,evening,setEvening,light,setLight,touring,setTouring,tourIndex,setTourIndex,paused,setPaused,move}=props;
  const [drawer,setDrawer]=useState<"rooms"|"layers"|"design"|null>(null);const [search,setSearch]=useState("");const [tutorial,setTutorial]=useState(false);
  const closeTutorial=()=>setTutorial(false);
  const found=useMemo(()=>rooms.filter(r=>(r.name+r.purpose).toLowerCase().includes(search.toLowerCase())),[search]);
  const layer=(k:keyof Layers)=>setLayers(v=>({...v,[k]:!v[k]}));
  const roomVisible=(id:RoomId)=>!hidden.has(id)&&(!isolated||isolated===id);
  const toggleRoom=(id:RoomId)=>{
    const show=!roomVisible(id);
    if(show&&isolated&&isolated!==id)setIsolated(null);
    setHidden(old=>{const next=new Set(old);if(show)next.delete(id);else next.add(id);return next});
  };
  const fullscreen=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
  const beginTour=()=>{setStarted(true);setMode("orbit");setTourIndex(0);setTouring(true);setPaused(false);onSelect(tour[0])};
  const resetDesign=()=>{setPalette("warm");setEvening(false);setLight(1)};
  return <div className={`hud ${!started?"menu-open":""}`} id="controls">
    <header className="topbar"><div className="brand"><span className="brand-paw">•</span><div><b>The Jin Little Paws Co.</b><small>SPATIAL PRESENTATION · EST. PLAN STUDY</small></div></div><div className="mode-tabs" role="group" aria-label="Viewing mode"><button className={mode==="orbit"?"active":""} onClick={resetView}>Dollhouse</button><button className={mode==="top"?"active":""} onClick={()=>setMode("top")}>Top plan</button><button className={mode==="walk"?"active":""} onClick={()=>setMode("walk")}>Walk inside</button></div><div className="top-actions"><button className={layers.transparentWalls?"active":""} onClick={()=>layer("transparentWalls")} title="Toggle transparent walls" aria-label="Toggle transparent walls">◫</button><button onClick={resetView} title="Reset view" aria-label="Reset view">↺</button><button onClick={fullscreen} title="Fullscreen" aria-label="Fullscreen">⛶</button></div></header>

    <nav className="toolrail" aria-label="Presentation tools">
      <button className={drawer==="rooms"?"active":""} onClick={()=>setDrawer(drawer==="rooms"?null:"rooms")}><b>⌕</b><span>Rooms</span></button>
      <button className={drawer==="layers"?"active":""} onClick={()=>setDrawer(drawer==="layers"?null:"layers")}><b>▱</b><span>Layers</span></button>
      <button className={drawer==="design"?"active":""} onClick={()=>setDrawer(drawer==="design"?null:"design")}><b>◐</b><span>Design</span></button>
      <button onClick={beginTour}><b>▷</b><span>Tour</span></button>
      <button onClick={()=>setTutorial(true)}><b>?</b><span>Help</span></button>
    </nav>

    {drawer&&<aside className={`drawer${drawer==="layers"?" drawer-layers":""}`}>
      <div className="drawer-head"><div><small>{drawer==="rooms"?"13 SPACES":drawer==="layers"?"VIEW CONTROL":"MATERIAL STUDIO"}</small><h2>{drawer[0].toUpperCase()+drawer.slice(1)}</h2></div><button onClick={()=>setDrawer(null)} aria-label="Close drawer">×</button></div>
      {drawer==="rooms"&&<><label className="search"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search rooms…" aria-label="Search rooms"/></label><div className="room-list">{found.map((r,i)=><article key={r.id} className={selected===r.id?"active":""}><button className="room-main" onClick={()=>onSelect(r.id)}><i style={{background:r.color}}/><span><small>{String(i+1).padStart(2,"0")}</small>{r.name}</span><b>→</b></button><div><button onClick={()=>toggleRoom(r.id)} aria-label={`${roomVisible(r.id)?"Hide":"Show"} ${r.name}`}>{roomVisible(r.id)?"Hide":"Show"}</button><button onClick={()=>setIsolated(isolated===r.id?null:r.id)}>{isolated===r.id?"Restore":"Isolate"}</button></div></article>)}</div><button className="text-action" onClick={()=>{setHidden(new Set());setIsolated(null)}}>Restore all rooms</button></>}
      {drawer==="layers"&&<div className="toggle-list"><div className="layer-note"><b>X-RAY VIEW</b><p>Make walls transparent to reveal furniture, fixtures and coloured shop zones.</p></div><Toggle label="Exterior & interior walls" on={layers.walls} change={()=>layer("walls")}/><Toggle label="Transparent walls" on={layers.transparentWalls} change={()=>layer("transparentWalls")}/><Toggle label="Roof / ceiling" on={layers.roof} change={()=>layer("roof")}/><Toggle label="Furniture & fixtures" on={layers.furniture} change={()=>layer("furniture")}/><Toggle label="Floating room labels" on={layers.labels} change={()=>layer("labels")}/><Toggle label="Coloured room zones" on={layers.zones} change={()=>layer("zones")}/><Toggle label="Hamsters & animations" on={layers.hamsters} change={()=>layer("hamsters")}/><div className="layer-subhead">GROOMING RINSE HOSES</div><Toggle label="Grooming Room 1 rinse hose" on={hoses.grooming1} change={()=>toggleHose("grooming1")}/><Toggle label="Grooming Room 2 rinse hose" on={hoses.grooming2} change={()=>toggleHose("grooming2")}/></div>}
      {drawer==="design"&&<div className="design"><h3>Material preset</h3><div className="swatches">{(["warm","sage","clay"] as PaletteName[]).map(p=><button key={p} className={palette===p?"active":""} onClick={()=>setPalette(p)}><i className={p}/><span>{p}</span></button>)}</div><h3>Lighting mood</h3><div className="segment"><button className={!evening?"active":""} onClick={()=>setEvening(false)}>Day</button><button className={evening?"active":""} onClick={()=>setEvening(true)}>Evening</button></div><label className="range">Lighting intensity <output>{Math.round(light*100)}%</output><input type="range" min="0.45" max="1.5" step="0.05" value={light} onChange={e=>setLight(Number(e.target.value))}/></label><button className="text-action" onClick={resetDesign}>Reset design</button></div>}
    </aside>}

    {selected&&drawer!=="layers"&&!touring&&!hoveredRoom&&<aside className="info-card"><button className="close" onClick={onClose} aria-label="Close room information">×</button><MiniPlan id={selected}/><div className="info-body"><div className="eyebrow">ROOM {String(rooms.findIndex(r=>r.id===selected)+1).padStart(2,"0")} · PLAN-BASED ESTIMATE</div><h2>{roomById[selected].name}</h2><p>{roomById[selected].short}</p><hr/><h3>Purpose & service</h3><p>{roomById[selected].purpose}</p>
      <div className="info-actions"><button onClick={()=>setIsolated(isolated===selected?null:selected)}>{isolated===selected?"Restore plan":"Isolate room"}</button><button onClick={()=>{setDrawer(null);onWalkHere(selected)}}>Walk here →</button></div></div></aside>}

    {touring&&<section className="tourbar"><div><small>GUIDED TOUR · {String(tourIndex+1).padStart(2,"0")}/{String(tour.length).padStart(2,"0")}</small><b>{roomById[tour[tourIndex]].name}</b><p>{roomById[tour[tourIndex]].short}</p></div><div className="tour-controls"><button disabled={tourIndex===0} onClick={()=>setTourIndex(i=>Math.max(0,i-1))}>←</button><button onClick={()=>setPaused(!paused)}>{paused?"Play":"Pause"}</button><button disabled={tourIndex===tour.length-1} onClick={()=>setTourIndex(i=>Math.min(tour.length-1,i+1))}>→</button><button onClick={()=>{setTourIndex(0);setPaused(false)}}>Replay</button><button onClick={()=>setTouring(false)}>Exit</button></div><div className="tour-progress"><i style={{width:`${(tourIndex+1)/tour.length*100}%`}}/></div></section>}
    {mode==="walk"&&<><div className="walk-hint"><b>WASD</b><span>move</span><b>DRAG</b><span>look</span><b>2× CLICK</b><span>room information</span><b>P</b><span>hold / put down hamster</span></div><Joystick move={move}/><button className="exit-walk" onClick={resetView}>← Return to dollhouse</button></>}
    {mode==="top"&&<div className="plan-hint"><b>TOP PLAN</b><span>Hover or tap a room</span></div>}
    {mode==="top"&&hoveredRoom&&<aside className="plan-room-preview" aria-label="Room preview"><h2>{roomById[hoveredRoom].name}</h2><p>{roomById[hoveredRoom].short}</p><p>{roomById[hoveredRoom].purpose}</p></aside>}
    {started&&mode==="walk"&&<span className={`walk-aim${layers.furniture&&focusedFixture?" on-target":""}`} aria-hidden="true"/>}
    {started&&mode!=="top"&&(mode==="walk"||layers.labels)&&layers.furniture&&focusedFixture&&<output className="fixture-focus">{focusedFixture}</output>}
    <footer className="status"><span><i/> LIVE 3D</span><p>ESTIMATED FROM SUBMITTED FLOOR PLAN · DIMENSIONS EDITABLE</p></footer>
    {!started&&<MainMenu start={()=>setStarted(true)} tour={beginTour} help={()=>setTutorial(true)}/>} 
    {tutorial&&<Tutorial close={closeTutorial}/>} 
  </div>;
}
