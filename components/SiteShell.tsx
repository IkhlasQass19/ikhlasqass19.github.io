'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, MapPin, Menu, Moon, Sun, X } from 'lucide-react';
import { animate, inView, motion, MotionConfig, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import Sculpture from './hero/Sculpture';

export function SiteMotion({children}:{children:React.ReactNode}) {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !('IntersectionObserver' in window)) return;
    const animations: {stop:()=>void}[] = [];
    const stop = inView('main section:not(.hero) h2', (element) => {
      animations.push(animate(element,{transform:['translateY(12px)','translateY(0px)'],opacity:[.7,1]},{duration:.46,ease:'easeOut'}));
    },{amount:.25});
    return () => { stop(); animations.forEach(animation=>animation.stop()); };
  },[reduced]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

function WorkButton() {
  const x=useMotionValue(0),y=useMotionValue(0);
  const springX=useSpring(x,{stiffness:310,damping:27}),springY=useSpring(y,{stiffness:310,damping:27});
  const reduced=useReducedMotion();
  const reset=()=>{x.set(0);y.set(0);};
  return <motion.a href="#work" className="btn btn-primary" style={{x:springX,y:springY}}
    onPointerMove={e=>{
      if(reduced||e.pointerType!=='mouse')return;
      const rect=e.currentTarget.getBoundingClientRect();
      x.set(((e.clientX-rect.left)/rect.width-.5)*7);y.set(((e.clientY-rect.top)/rect.height-.5)*5);
    }} onPointerLeave={reset} onBlur={reset}>
    Explore My Work <ArrowDownRight size={17} aria-hidden="true"/>
  </motion.a>;
}

export function Mark() {
  return <svg viewBox="0 0 44 34" width="39" height="30" fill="none" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="m3 25 6.4-18h5.2l-6.4 18z"/>
    <path stroke="currentColor" strokeWidth="4.7" d="M33.2 17.6c-1.8 5.1-6.8 8.4-11.2 7.4-4.5-1.1-6.6-6-4.8-11.1 1.9-5.1 6.9-8.4 11.3-7.3 4.5 1.1 6.6 6 4.7 11Z"/>
    <path stroke="var(--brand-dot)" strokeWidth="3.7" d="m25.7 19.5 8.1 8.1"/>
  </svg>;
}

const navLinks = [{id:'work',label:'Work'},{id:'about',label:'About'},{id:'expertise',label:'Expertise'},{id:'experience',label:'Experience'}];
export function Header() {
  const [mode,setMode]=useState<'dark'|'light'>('dark');
  const [menu,setMenu]=useState(false);
  const [current,setCurrent]=useState('');
  const menuButton=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    setMode(document.documentElement.dataset.theme==='light'?'light':'dark');
    let frame=0;
    const ids=['work','about','expertise','experience','writing','contact'];
    const update=()=>{
      frame=0;
      const past=ids.filter(id=>(document.getElementById(id)?.getBoundingClientRect().top ?? Infinity)<=window.innerHeight*.38);
      setCurrent(past.at(-1)??'');
    };
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update);};
    update(); window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);};
  },[]);
  useEffect(()=>{
    if(!menu)return;
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setMenu(false);menuButton.current?.focus();}};
    const mq=window.matchMedia('(min-width: 761px)');
    const resize=()=>{if(mq.matches)setMenu(false);};
    mq.addEventListener('change',resize);document.addEventListener('keydown',close);
    return ()=>{mq.removeEventListener('change',resize);document.removeEventListener('keydown',close);};
  },[menu]);
  const toggle=()=>{
    const next=mode==='dark'?'light':'dark';
    document.documentElement.dataset.theme=next;
    document.documentElement.style.colorScheme=next;
    try{localStorage.setItem('iq-theme',next);}catch{}
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',next==='dark'?'#08090D':'#f7f6fa');
    setMode(next);
  };
  return <header className="site-header">
    <div className="wrap nav-shell">
      <a href="#top" className="brand" aria-label="Ikhlas Qassimi, home" onClick={()=>setMenu(false)}><Mark/><span>Ikhlas Qassimi</span></a>
      <nav aria-label="Main navigation" className={'desktop-nav'+(menu?' open':'')} id="main-nav">
        {navLinks.map(n=><a key={n.id} href={'#'+n.id} aria-current={current===n.id?'location':undefined} onClick={()=>setMenu(false)}>{n.label}</a>)}
      </nav>
      <div className="nav-actions"><button type="button" className="theme-switch" onClick={toggle} aria-label={'Switch to '+(mode==='dark'?'light':'dark')+' theme'} title={'Switch to '+(mode==='dark'?'light':'dark')+' theme'}>{mode==='dark'?<Sun size={17}/>:<Moon size={17}/>}</button>
        <a href="#contact" className="header-contact" onClick={()=>setMenu(false)}>Get in touch <ArrowUpRight size={14}/></a>
        <button ref={menuButton} type="button" className="menu-toggle" aria-controls="main-nav" aria-expanded={menu} aria-label={menu?'Close navigation':'Open navigation'} onClick={()=>setMenu(!menu)}>{menu?<X size={20}/>:<Menu size={21}/>}</button>
      </div>
    </div>
  </header>;
}

function SocialGlyph({type}:{type:'github'|'linkedin'}) {
  return type==='github' ? <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.05c-3.1.67-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15 1 .1.86 2.63 3.25 1.53.1-.72.39-1.21.7-1.5-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.43-2.22 1.14-3-.11-.28-.49-1.42.11-2.96 0 0 .93-.3 3.05 1.14a10.65 10.65 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96a4.3 4.3 0 0 1 1.15 3c0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v2.43c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z"/></svg> :
    <svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M3 3h18v18H3z" rx="2"/><path fill="var(--bg)" d="M6 9h2.5v9H6zm1.3-4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM10 9h2.4v1.2c.5-.9 1.4-1.45 2.7-1.45 2.35 0 3.3 1.35 3.3 3.95V18h-2.5v-4.9c0-1.5-.5-2.1-1.5-2.1-1.35 0-1.8.9-1.8 2.25V18H10z"/></svg>;
}
export function SocialLinks() {
  return <div className="social-links"><a href="https://github.com/IkhlasQass19"><SocialGlyph type="github"/>GitHub</a><a href="https://www.linkedin.com/in/ikhlasqassimi"><SocialGlyph type="linkedin"/>LinkedIn</a></div>;
}
export function Hero() {
  const hero=useRef<HTMLElement>(null);
  return <section ref={hero} className="hero" id="top" aria-labelledby="hero-name" onPointerMove={e=>{
    if(e.pointerType!=='mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const rect=e.currentTarget.getBoundingClientRect();
    hero.current?.style.setProperty('--light-x',((e.clientX-rect.left)/rect.width*100).toFixed(1)+'%');
    hero.current?.style.setProperty('--light-y',((e.clientY-rect.top)/rect.height*100).toFixed(1)+'%');
  }}>
    <div className="hero-specks" aria-hidden="true"/>
    <div className="wrap hero-layout">
      <div className="hero-text">
        <p className="availability"><span aria-hidden="true"/>Open to UK opportunities</p>
        <h1 id="hero-name"><span>Ikhlas</span><em>Qassimi<span className="name-dot">.</span></em></h1>
        <p className="hero-role">Application Software Engineer II <span>at</span> Oracle</p>
        <p className="hero-intro">I build backend services and AI systems that turn agricultural data into decisions.</p>
        <div className="hero-actions"><WorkButton/>
        <a href="#contact" className="btn btn-secondary">Let’s Connect <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </div>
      <Sculpture/>
    </div>
    <div className="wrap hero-foot">
      <a className="scroll-hint" href="#work"><ArrowDown size={15} aria-hidden="true"/>Scroll to explore</a>
      <span className="hero-location"><MapPin size={14} aria-hidden="true"/> Casablanca, Morocco</span>
      <SocialLinks/>
    </div>
  </section>;
}
