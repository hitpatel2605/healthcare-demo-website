import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home'; import Services from './pages/Services'; import ServiceDetail from './pages/ServiceDetail'; import About from './pages/About'; import Projects from './pages/Projects'; import Contact from './pages/Contact';
export default function App() { return <Routes><Route element={<Layout />}><Route path="/" element={<Home />} /><Route path="/services" element={<Services />} /><Route path="/services/:slug" element={<ServiceDetail />} /><Route path="/about" element={<About />} /><Route path="/projects" element={<Projects />} /><Route path="/contact" element={<Contact />} /><Route path="*" element={<Navigate to="/" replace />} /></Route></Routes>; }
