import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Capabilities from './pages/Capabilities';
import About from './pages/About';
import Contact from './pages/Contact';
function NotFound(){return <section className="section"><div className="container empty-state"><h1>Page not found</h1><a className="text-link" href="/">Return home</a></div></section>}
export default function App(){return <Layout><Routes><Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/><Route path="/projects/:slug" element={<ProjectDetail/>}/><Route path="/capabilities" element={<Capabilities/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></Layout>}
