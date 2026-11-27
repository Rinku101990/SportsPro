import React from 'react';
const links = ['Home', 'Live', 'Schedule', 'Tournaments', 'Highlights', 'Sports'];
export default function Header() {
  return <header className="header"><a className="brand" href="#home" aria-label="SportsPro home">SPORT<span>⚡</span>PRO</a><nav className="desktop-nav">{links.map((x,i)=><a className={i===0?'active':''} href={i===1?'#live':i===3?'#tournaments':i===4?'#highlights':'#home'} key={x}>{x}{x==='Live'&&<i className="nav-live-dot"/>}</a>)}</nav><div className="header-actions"><button className="icon-button" aria-label="Search">⌕</button><button className="profile-button">Sign in</button></div><button className="mobile-search" aria-label="Search">⌕</button></header>;
}
