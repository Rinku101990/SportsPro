import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import {LiveSection,TournamentSection,SportsSection,HighlightsSection} from './components/ContentSections.jsx';
function App(){return <div id="home" className="app-shell"><Header/><main><div className="page-wrap"><Hero/><LiveSection/><TournamentSection/><SportsSection/><HighlightsSection/><section className="replay-strip"><div><span className="eyebrow-text">NEVER MISS A MOMENT</span><h2>Every match has a story.<br/><em>Watch it again.</em></h2></div><button className="primary-button" type="button">EXPLORE REPLAYS ↗</button></section></div></main><footer><a className="brand" href="#home">SPORT<span>⚡</span>PRO</a><p>Every Moment Matters.</p><span>© {new Date().getFullYear()} SportsPro. All rights reserved.</span></footer><nav className="mobile-bottom"><a className="selected" href="#home"><b>⌂</b>Home</a><a href="#live"><b>◉</b>Live</a><a href="#tournaments"><b>▦</b>Events</a><a href="#highlights"><b>▶</b>Videos</a><a href="#home"><b>☻</b>Profile</a></nav></div>}
export default App;
