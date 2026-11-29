import React,{useEffect,useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {Menu,X,ArrowUpRight,Instagram,Mail,MessageCircle} from 'lucide-react';
import Brand from './Brand';
const wa=import.meta.env.VITE_WHATSAPP_NUMBER||'';
export function Header(){const [open,setOpen]=useState(false);const links=[['Home','/'],['Projects','/projects'],['Capabilities','/capabilities'],['About','/about'],['Contact','/contact']];return <header className="site-header"><div className="container nav-wrap"><Brand/><button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><nav className={open?'nav-links open':'nav-links'}>{links.map(([label,to])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)}>{label}</NavLink>)}<Link className="nav-cta" to="/contact" onClick={()=>setOpen(false)}>Start a project <ArrowUpRight size={16}/></Link></nav></div></header>}
export function Footer(){return <footer className="footer"><div className="container footer-grid"><div><Brand/><p className="footer-copy">Ideas into impact. We design and develop practical digital, electronic and engineering solutions.</p><div className="socials"><a href={import.meta.env.VITE_INSTAGRAM_URL||'https://www.instagram.com/fenrora_tech/'} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>{wa&&<a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle/></a>}</div></div><div><h4>Explore</h4><Link to="/projects">Our projects</Link><Link to="/capabilities">Capabilities</Link><Link to="/about">About Fenrora</Link><Link to="/contact">Contact</Link></div><div><h4>Build with us</h4><p>Have an idea, academic project or business requirement?</p><Link className="footer-link" to="/contact">Tell us about it <ArrowUpRight size={15}/></Link><a href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL||'your-email@example.com'}`}><Mail size={15}/> {import.meta.env.VITE_CONTACT_EMAIL||'your-email@example.com'}</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Fenrora Technologies. All rights reserved.</span><a href={import.meta.env.VITE_ADMIN_URL || "https://admin.your-domain.com"}>Admin</a><span>Innovate. Design. Develop.</span></div></footer>}
export default function Layout({children}){
const {pathname}=useLocation();
useEffect(()=>{
const targets=document.querySelectorAll('main .section, main .page-hero, main .student-banner, main .cta-section');
if(!('IntersectionObserver' in window))return;
const observer=new IntersectionObserver((entries)=>entries.forEach((entry)=>{
if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
targets.forEach((target)=>{target.classList.add('reveal-on-scroll');observer.observe(target)});
return()=>observer.disconnect();
},[pathname]);
return <><Header/><main key={pathname} className="route-content">{children}</main><Footer/></>
}