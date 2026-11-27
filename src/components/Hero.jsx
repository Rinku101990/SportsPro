import React, { useState } from 'react';
import { featured } from '../data/content.js';
export default function Hero() {
  const [index,setIndex] = useState(0); const item=featured[index];
  const move = (d)=>setIndex((index+d+featured.length)%featured.length);
  return <section className={`hero hero-${item.theme}`} aria-label="Featured matches">
    <div className="hero-text"><div className="eyebrow"><span className={item.status==='LIVE'?'live-pill':'upcoming-pill'}>{item.status==='LIVE'?'● LIVE NOW':item.status}</span><span>{item.tag}</span></div><p className="hero-kicker">{item.tournament}</p><h1>{item.title}</h1><p className="hero-meta">◷ &nbsp;{item.meta}<span>⌖ &nbsp;{item.venue}</span></p><div className="hero-actions"><button className="primary-button" type="button">{item.status==='LIVE'?'▶ WATCH LIVE':'VIEW MATCH DETAILS'} <span>↗</span></button><button className="round-button" onClick={()=>move(1)} aria-label="Next featured match">→</button></div></div>
    <div className="hero-visual"><div className="stadium-glow"/><div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="versus">VS</div><div className="team-crest crest-a"><span>SP</span><small>HOME</small></div><div className="team-crest crest-b"><span>XI</span><small>AWAY</small></div><div className="hero-caption">{item.status==='LIVE'?'THE GAME IS ON':'THE NEXT BIG GAME'}</div></div>
    <button className="hero-arrow prev" onClick={()=>move(-1)} aria-label="Previous match">‹</button><button className="hero-arrow next" onClick={()=>move(1)} aria-label="Next match">›</button><div className="hero-dots">{featured.map((_,i)=><button key={i} onClick={()=>setIndex(i)} className={i===index?'selected':''} aria-label={`Show slide ${i+1}`}/>)}</div>
  </section>;
}
