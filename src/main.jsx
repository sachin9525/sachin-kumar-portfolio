import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Github, MapPin, Menu, X, Code2, Server, Database, Wrench } from 'lucide-react';
import './styles.css';

const projects = [
  { number:'01', title:'AuthKit', type:'Full-stack authentication platform', description:'A secure user-management system with JWT authentication, email verification, role-based access and a real-time admin dashboard.', tags:['React','Node.js','Express','MongoDB','JWT'], live:'https://auth-frontend-tau-ashen.vercel.app/', accent:'lime' },
  { number:'02', title:'DevTinder', type:'Professional networking API', description:'A robust backend for making professional connections, featuring secure auth, profile management and a complete connection-request workflow.', tags:['Node.js','Express','Mongoose','REST API'], code:'https://github.com/sachin9525/devTinder', accent:'coral' },
  { number:'03', title:'Product Store', type:'Responsive e-commerce experience', description:'A mobile-first product interface with dynamic filtering, cart functionality and real-time inventory simulation through structured JSON data.', tags:['JavaScript','HTML5','CSS3','Responsive UI'], live:'https://sachin9525.github.io/Project_01/', accent:'blue' },
];
const skills = [
  { icon:Server, title:'Backend', items:'Node.js · Express.js · RESTful APIs · JWT Authentication' },
  { icon:Code2, title:'Frontend', items:'JavaScript ES6+ · React.js · HTML5 · CSS3 · Tailwind' },
  { icon:Database, title:'Database', items:'MongoDB · Mongoose · Data modeling' },
  { icon:Wrench, title:'Toolbox', items:'Git · GitHub · Postman · VS Code' },
];

function App(){
  const [open,setOpen]=useState(false); const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{const fn=()=>setScrolled(scrollY>20); addEventListener('scroll',fn); return()=>removeEventListener('scroll',fn)},[]);
  const go=()=>setOpen(false);
  return <>
    <header className={scrolled?'nav scrolled':'nav'}>
      <a className="logo" href="#home" aria-label="Sachin Kumar home">SK<span>.</span></a>
      <button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
      <nav className={open?'nav-links open':'nav-links'}><a onClick={go} href="#about">About</a><a onClick={go} href="#work">Work</a><a onClick={go} href="#experience">Experience</a><a onClick={go} href="#contact">Contact</a><a onClick={go} className="nav-cta" href="/Sachin_Kumar_Resume.pdf" download>Resume <ArrowDown size={15}/></a></nav>
    </header>
    <main>
      <section id="home" className="hero section-shell"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="eyebrow"><span className="pulse"/> Available for opportunities</div><h1>I build the logic<br/>behind <em>great</em> products.</h1><div className="hero-bottom"><p>MERN Stack Developer focused on secure APIs, thoughtful interfaces and web experiences that work beautifully at every layer.</p><a className="circle-link" href="#work" aria-label="See my work"><ArrowDown/></a></div><div className="hero-meta"><span><MapPin size={16}/> Bhopal, India</span><span>Full-stack · Backend-first</span></div></section>
      <section id="about" className="about section-shell section-pad"><div className="section-label">01 / About</div><div className="about-copy"><h2>Curious by nature.<br/><span>Precise by practice.</span></h2><p>I'm Sachin, an aspiring software developer with a strong foundation in full-stack engineering. I enjoy turning complex backend problems into simple, reliable product experiences.</p><p>My recent work dives deep into Node.js internals—event loops, streams, middleware and scalable architecture—while keeping the user experience firmly in view.</p></div></section>
      <section id="work" className="work section-pad"><div className="section-shell"><div className="section-label light">02 / Selected work</div><div className="work-head"><h2>Built to solve.<br/>Designed to last.</h2><span>2025—2026</span></div><div className="project-list">{projects.map(p=><article className={`project ${p.accent}`} key={p.title}><div className="project-number">{p.number}</div><div className="project-body"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><div className="project-links">{p.live&&<a href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight/></a>}{p.code&&<a href={p.code} target="_blank" rel="noreferrer">View code <Github/></a>}</div></article>)}</div></div></section>
      <section className="skills section-shell section-pad"><div className="section-label">03 / Capabilities</div><div className="skills-grid">{skills.map(({icon:Icon,title,items},i)=><article key={title}><div className="skill-top"><Icon/><span>0{i+1}</span></div><h3>{title}</h3><p>{items}</p></article>)}</div></section>
      <section id="experience" className="experience section-shell section-pad"><div className="section-label">04 / Journey</div><div className="timeline"><article className="featured-row"><div className="time">Jan—Jun 2026</div><div><span className="row-kicker">Experience</span><h3>MERN Stack Developer Intern</h3><p className="place">AnnPro IT Solution</p><p>Built secure full-stack systems, REST APIs and an admin dashboard while working with practical software-development workflows.</p></div></article><article><div className="time">2025—Present</div><div><span className="row-kicker">Education</span><h3>M.Tech, Computer Science</h3><p className="place">Oriental Institute of Science and Technology</p></div></article><article><div className="time">2020—2024</div><div><span className="row-kicker">Education</span><h3>B.Tech, Computer Science</h3><p className="place">Millennium Institute of Technology and Science · CGPA 8.17</p></div></article></div></section>
      <section className="learning section-shell section-pad"><div className="section-label">05 / Learning</div><div className="learning-grid"><h2>Always<br/><em>shipping.</em><br/>Always learning.</h2><div><p><strong>Namaste Node.js</strong><span>Akshay Saini · Node internals, middleware & high-performance server logic</span></p><p><strong>MERN Stack Developer</strong><span>AnnPro IT Solution · Industrial development workflows</span></p><p><strong>Modern Web Development</strong><span>Sheryians Coding School · Programming logic & web engineering</span></p></div></div></section>
      <section id="contact" className="contact"><div className="section-shell"><span className="contact-kicker">Have a project or opportunity?</span><h2>Let's build something<br/><em>worth using.</em></h2><a className="email-link" href="mailto:sachinkumar952577@gmail.com">sachinkumar952577@gmail.com <ArrowUpRight/></a><div className="contact-foot"><span>© {new Date().getFullYear()} Sachin Kumar</span><div><a href="https://github.com/sachin9525" target="_blank" rel="noreferrer">GitHub</a><a href="tel:+916207337722">Phone</a><a href="#home">Back to top ↑</a></div></div></div></section>
    </main>
  </>
}
createRoot(document.getElementById('root')).render(<App/>);
