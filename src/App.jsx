import React, { useState, useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { 
  GraduationCap, 
  Plane, 
  FileText, 
  Globe, 
  BookOpen, 
  Phone, 
  MapPin, 
  Menu, 
  X, 
  ChevronRight, 
  ArrowRight,
  Send,
  CheckCircle2,
  Award,
  Users,
  Search,
  User,
  Lock,
  LayoutDashboard,
  LogOut,
  Bell,
  Settings,
  FileCheck,
  Star,
  Map,
  ArrowLeft,
  Upload,
  FilePlus,
  Trash2,
  Eye,
  Download
} from "lucide-react";

/**
 * ------------------------------------------------------------------
 * CROSSEA ABROAD EDUCATION - FINAL PRODUCTION VERSION
 * ------------------------------------------------------------------
 * Features:
 * 1. Fonts: Poppins (Headings) + Montserrat (Body)
 * 2. 3D Earth & Animations
 * 3. Functional User Portal (Docs, Profile, Dashboard)
 * 4. Fixed Service Modals
 * 5. University Lists
 */

// --- GLOBAL STYLES & FONTS ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap');
    
    body {
      font-family: 'Montserrat', sans-serif;
    }
    
    h1, h2, h3, h4, h5, h6, .font-heading {
      font-family: 'Poppins', sans-serif;
    }

    .scrollbar-hide::-webkit-scrollbar {
        display: none;
    }
    .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
  `}</style>
);

// --- 3D COMPONENT ---
const InteractiveGlobe = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xffffff, 0.02);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 14;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement);
    }

    const earthGeo = new THREE.SphereGeometry(6, 48, 48); 
    const earthMat = new THREE.MeshBasicMaterial({ 
      color: 0xf97316, 
      wireframe: true,
      transparent: true, 
      opacity: 0.12
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earth);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 800;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / particlesCount);
      const theta = Math.sqrt(particlesCount * Math.PI) * phi;
      const r = 6;
      posArray[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      posArray[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      posArray[i * 3 + 2] = r * Math.cos(phi);
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.06,
      color: 0xf97316,
      transparent: true,
      opacity: 0.6,
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    const satelliteGeo = new THREE.SphereGeometry(0.15, 8, 8);
    const satelliteMat = new THREE.MeshBasicMaterial({ color: 0xea580c });
    const sat1 = new THREE.Mesh(satelliteGeo, satelliteMat);
    const sat2 = new THREE.Mesh(satelliteGeo, satelliteMat);
    scene.add(sat1);
    scene.add(sat2);

    let mouseX = 0;
    let mouseY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onDocumentMouseMove = (event) => {
      mouseX = (event.clientX - windowHalfX) * 0.001;
      mouseY = (event.clientY - windowHalfY) * 0.001;
    };

    document.addEventListener('mousemove', onDocumentMouseMove);
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();
      earth.rotation.y += 0.0015;
      particlesMesh.rotation.y += 0.0015;
      
      earth.rotation.x += (mouseY - earth.rotation.x) * 0.05;
      earth.rotation.z += (mouseX - earth.rotation.z) * 0.05;
      particlesMesh.rotation.x += (mouseY - particlesMesh.rotation.x) * 0.05;

      sat1.position.x = Math.cos(time * 0.8) * 8;
      sat1.position.z = Math.sin(time * 0.8) * 8;
      sat1.position.y = Math.sin(time * 0.2) * 2;
      
      sat2.position.y = Math.cos(time * 0.6) * 9;
      sat2.position.z = Math.sin(time * 0.6) * 9;
      sat2.position.x = Math.sin(time * 0.6) * 2;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('mousemove', onDocumentMouseMove);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      earthGeo.dispose();
      earthMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none opacity-60 md:opacity-100" />;
};

// --- LOADING ANIMATION ---
const LoadingScreen = ({ text = "Loading..." }) => (
  <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center">
    <div className="relative w-32 h-32 mb-8">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        className="absolute inset-0 flex items-center justify-center text-orange-100"
      >
        <Globe size={80} strokeWidth={1} />
      </motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-500 p-2 rounded-full shadow-lg text-white">
           <Plane size={24} className="transform rotate-90" />
        </div>
      </motion.div>
    </div>
    <h3 className="text-2xl font-heading font-bold text-slate-800 tracking-wider">{text}</h3>
    <p className="text-slate-400 text-sm mt-2 font-medium">Preparing your journey...</p>
  </div>
);

// --- NAVIGATION ---
const Navbar = ({ onViewChange, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (view, hash = null) => {
    setIsOpen(false);
    onViewChange(view, hash);
  };

  const navLinks = [
    { name: "Home", view: "landing", hash: "home" },
    { name: "About", view: "landing", hash: "about" },
    { name: "Services", view: "landing", hash: "services" },
    { name: "Destinations", view: "landing", hash: "destinations" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || currentView !== 'landing' ? "bg-white/95 backdrop-blur-md shadow-lg py-3 border-b border-orange-100" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div onClick={() => handleNavClick('landing', 'home')} className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white font-heading font-bold text-xl shadow-lg shadow-orange-500/30 group-hover:scale-105 transition-transform">C</div>
          <div className="flex flex-col">
            <span className={`text-xl font-heading font-bold tracking-wide ${(scrolled || currentView !== 'landing') ? 'text-slate-800' : 'text-slate-900'} transition-colors`}>CROSSEA</span>
            <span className="text-[10px] text-orange-500 uppercase tracking-widest leading-none font-bold">Abroad Education</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNavClick(link.view, link.hash)}
              className={`text-sm font-bold font-heading transition-colors uppercase tracking-wider relative group ${(scrolled || currentView !== 'landing') ? 'text-slate-600 hover:text-orange-500' : 'text-slate-700 hover:text-orange-600'}`}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
          <button onClick={() => handleNavClick('login')} className="text-sm font-bold font-heading text-slate-600 hover:text-orange-500 uppercase tracking-wider">Login</button>
          <button onClick={() => handleNavClick('register')} className="px-6 py-2 bg-orange-500 text-white text-sm font-bold font-heading rounded-full shadow-lg shadow-orange-500/30 hover:bg-orange-600 hover:shadow-orange-500/40 hover:scale-105 transition-all">Register</button>
        </div>

        <button className="md:hidden text-slate-800" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 shadow-xl"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <button key={link.name} onClick={() => handleNavClick(link.view, link.hash)} className="text-left text-slate-700 hover:text-orange-500 text-lg font-heading font-medium">{link.name}</button>
              ))}
              <hr className="border-slate-100 my-2"/>
              <button onClick={() => handleNavClick('login')} className="text-left text-slate-700 hover:text-orange-500 text-lg font-heading font-medium">Login</button>
              <button onClick={() => handleNavClick('register')} className="text-left text-orange-600 font-heading font-bold text-lg">Register Now</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- DATA CONSTANTS ---
const UNIVERSITIES_DATA = {
  USA: [
    { name: "Massachusetts Institute of Technology (MIT)", location: "Cambridge, MA", rank: "#1", fees: "$57,000" },
    { name: "Stanford University", location: "Stanford, CA", rank: "#3", fees: "$56,000" },
    { name: "Harvard University", location: "Cambridge, MA", rank: "#4", fees: "$54,000" },
    { name: "University of California, Berkeley", location: "Berkeley, CA", rank: "#10", fees: "$44,000" },
  ],
  UK: [
    { name: "University of Oxford", location: "Oxford", rank: "#2", fees: "£28,000" },
    { name: "University of Cambridge", location: "Cambridge", rank: "#5", fees: "£30,000" },
    { name: "Imperial College London", location: "London", rank: "#6", fees: "£32,000" },
  ],
  Canada: [
    { name: "University of Toronto", location: "Toronto", rank: "#21", fees: "CAD 58,000" },
    { name: "McGill University", location: "Montreal", rank: "#30", fees: "CAD 45,000" },
    { name: "University of British Columbia", location: "Vancouver", rank: "#34", fees: "CAD 42,000" },
  ],
  Australia: [
    { name: "University of Melbourne", location: "Melbourne", rank: "#33", fees: "AUD 45,000" },
    { name: "University of Sydney", location: "Sydney", rank: "#41", fees: "AUD 48,000" },
    { name: "Australian National University", location: "Canberra", rank: "#30", fees: "AUD 44,000" },
  ],
  Germany: [
    { name: "Technical University of Munich", location: "Munich", rank: "#49", fees: "€0 - €150" },
    { name: "Ludwig Maximilian University", location: "Munich", rank: "#59", fees: "€0 - €150" },
    { name: "Heidelberg University", location: "Heidelberg", rank: "#65", fees: "€170" },
  ],
};

const SERVICE_DETAILS = {
  "University Admission": "Our comprehensive admission counseling includes profile evaluation, university shortlisting, SOP editing, and application tracking. We ensure your application stands out to admissions committees.",
  "Visa Assistance": "Expert guidance on visa documentation, interview preparation mock sessions, and financial proof verification. We have a 99% success rate in student visa approvals.",
  "Career Counseling": "In-depth psychometric testing and one-on-one sessions to align your career goals with the right course and university. We help you find your passion.",
  "Test Preparation": "Intensive coaching for IELTS, TOEFL, GRE, and GMAT with certified trainers and mock tests. Access our digital library of resources anytime.",
  "Accommodation": "We help you find on-campus or off-campus housing that fits your budget and lifestyle. We partner with secure student housing providers globally.",
  "Travel Support": "Complete assistance with flight bookings at student rates, forex cards, travel insurance, and airport pickups upon arrival."
};

// --- SUB-VIEWS ---

const UniversitiesList = ({ country, onBack }) => {
  const list = UNIVERSITIES_DATA[country] || [];
  
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-12 px-6">
      <div className="container mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-orange-500 font-bold mb-8 transition-colors">
          <ArrowLeft size={20} /> Back to Destinations
        </button>
        
        <div className="mb-10">
          <span className="text-orange-500 font-bold tracking-widest uppercase text-xs">Top Universities in</span>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slate-900 mt-2">{country}</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {list.length > 0 ? list.map((uni, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-orange-200 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-orange-50 rounded-lg text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <GraduationCap size={28} />
                </div>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full uppercase tracking-wide">
                  Global Rank {uni.rank}
                </span>
              </div>
              <h3 className="text-xl font-heading font-bold text-slate-900 mb-2">{uni.name}</h3>
              <div className="space-y-2 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-orange-400" /> {uni.location}
                </div>
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-orange-400" /> Avg Fees: <span className="text-slate-900 font-bold">{uni.fees}</span>
                </div>
              </div>
              <button className="w-full mt-6 py-3 border border-orange-500 text-orange-600 font-bold rounded-lg hover:bg-orange-50 transition-colors">
                View Course Details
              </button>
            </motion.div>
          )) : (
            <div className="col-span-2 text-center py-20 text-slate-400">
              <p>No universities listed for this region yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ServiceDetailModal = ({ service, onClose }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-6"
    onClick={onClose}
  >
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }}
      className="bg-white max-w-lg w-full rounded-2xl p-8 shadow-2xl relative"
      onClick={e => e.stopPropagation()}
    >
      <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800"><X size={24} /></button>
      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-6 mx-auto">
        <Award size={32} />
      </div>
      <h3 className="text-2xl font-heading font-bold text-slate-900 text-center mb-4">{service}</h3>
      <p className="text-slate-600 text-center leading-relaxed mb-8 font-medium">
        {SERVICE_DETAILS[service] || "Contact us for more details about this premium service designed to help you succeed abroad."}
      </p>
      <button onClick={onClose} className="w-full py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition-colors font-heading">
        Got it
      </button>
    </motion.div>
  </motion.div>
);

// --- MAIN LANDING COMPONENTS ---

const FloatingCard = ({ icon: Icon, text, delay, x, y, onClick }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.8 }}
    whileHover={{ scale: 1.1, rotate: 2 }}
    onClick={onClick}
    className={`absolute hidden lg:flex items-center gap-3 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl border-l-4 border-orange-500 z-20 cursor-pointer hover:bg-orange-50 transition-colors`}
    style={{ top: y, right: x }}
  >
    <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
      <Icon size={20} />
    </div>
    <span className="text-sm font-bold font-heading text-slate-800">{text}</span>
  </motion.div>
);

const LandingPage = ({ onViewChange, onServiceClick, onDestClick }) => {
  return (
    <>
      {/* HERO */}
      <section id="home" className="relative w-full h-screen flex items-center overflow-hidden bg-gradient-to-b from-orange-50 via-white to-white">
        <InteractiveGlobe />

        <FloatingCard icon={Plane} text="Flight Bookings" delay={1.2} x="15%" y="30%" onClick={() => onViewChange('landing', 'services')} />
        <FloatingCard icon={GraduationCap} text="Top Universities" delay={1.4} x="10%" y="60%" onClick={() => onViewChange('landing', 'destinations')} />
        <FloatingCard icon={FileText} text="Visa Documents" delay={1.6} x="25%" y="45%" onClick={() => onViewChange('landing', 'services')} />

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 border border-orange-200 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              <span className="text-xs font-bold text-orange-700 uppercase tracking-widest">Admissions Open 2025</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-slate-900 leading-[1.1] mb-6">
              Cross the Sea to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                Your Future.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl leading-relaxed font-medium">
              Crossea Abroad Education bridges the gap between your dreams and global universities. Expert counseling, seamless visa processing, and a world of opportunities await.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => onViewChange('register')} className="px-8 py-4 bg-orange-500 rounded-full text-white font-bold font-heading text-lg shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:bg-orange-600 hover:scale-105 transition-all flex items-center justify-center gap-2">
                Start Your Journey <Plane size={20} className="transform -rotate-45" />
              </button>
              <button onClick={() => onViewChange('landing', 'services')} className="px-8 py-4 bg-white border-2 border-slate-100 rounded-full text-slate-700 font-bold font-heading text-lg hover:border-orange-500 hover:text-orange-500 transition-all flex items-center justify-center gap-2 shadow-sm">
                 <Search size={20} /> Explore Options
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block">What We Do</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 leading-tight">Comprehensive Services</h2>
            <div className="w-24 h-1.5 bg-orange-500 rounded-full mt-4 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: GraduationCap, title: "University Admission", desc: "Shortlisting and application guidance." },
              { icon: FileText, title: "Visa Assistance", desc: "Mock interviews and document prep." },
              { icon: Users, title: "Career Counseling", desc: "Psychometric tests and path finding." },
              { icon: Globe, title: "Test Preparation", desc: "IELTS, TOEFL, GRE, GMAT coaching." },
              { icon: MapPin, title: "Accommodation", desc: "Finding safe student housing abroad." },
              { icon: Plane, title: "Travel Support", desc: "Flights, Forex, and landing support." }
            ].map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white border border-slate-100 p-8 rounded-2xl shadow-lg hover:shadow-orange-500/10 hover:border-orange-200 transition-all group cursor-pointer flex flex-col"
              >
                <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center mb-6 text-orange-500 group-hover:scale-110 transition-transform">
                  <s.icon size={28} />
                </div>
                <h3 className="text-xl font-heading font-bold text-slate-900 mb-3 group-hover:text-orange-600">{s.title}</h3>
                <p className="text-slate-500 mb-6 flex-grow">{s.desc}</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); onServiceClick(s.title); }}
                  className="flex items-center text-orange-500 text-sm font-bold font-heading hover:text-orange-600 transition-colors"
                >
                  Learn More <ChevronRight size={16} className="ml-1" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="text-orange-500 font-bold tracking-widest uppercase text-xs mb-2 block">Where To Go</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 leading-tight">Top Study Destinations</h2>
            <div className="w-24 h-1.5 bg-orange-500 rounded-full mt-4 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[ 
              { c: "USA", col: "from-blue-600 to-red-600" }, 
              { c: "UK", col: "from-blue-800 to-red-600" },
              { c: "Canada", col: "from-red-500 to-red-700" },
              { c: "Australia", col: "from-blue-700 to-red-500" },
              { c: "Germany", col: "from-yellow-500 to-red-600" },
              { c: "New Zealand", col: "from-blue-800 to-red-600" },
              { c: "Ireland", col: "from-green-600 to-orange-500" },
              { c: "France", col: "from-blue-600 to-red-500" }
            ].map((d, i) => (
               <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                onClick={() => onDestClick(d.c)}
                className="relative h-80 rounded-2xl overflow-hidden cursor-pointer group shadow-lg"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${d.col} opacity-90 group-hover:scale-110 transition-transform duration-700`}></div>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full text-white">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-orange-200 text-xs font-bold uppercase tracking-wider mb-1">Study In</p>
                      <h3 className="text-2xl font-heading font-bold">{d.c}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:bg-white group-hover:text-orange-600 transition-all">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { num: "12+", label: "Years Experience" },
              { num: "5k+", label: "Students Placed" },
              { num: "150+", label: "University Partners" },
              { num: "99%", label: "Visa Success" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-orange-500 mb-2">{stat.num}</h3>
                <p className="text-slate-500 text-sm uppercase tracking-wider font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION (Moved to Footer Area) */}
      <section id="contact" className="py-24 relative bg-slate-900 text-white">
         <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 to-slate-900 z-0"></div>
         <div className="container mx-auto px-6 relative z-10">
           <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10">
              <div className="text-center mb-10">
                <span className="text-orange-400 font-bold tracking-widest uppercase text-xs mb-2 block">Get In Touch</span>
                <h2 className="text-3xl font-heading font-bold mb-4">Ready to Cross the Sea?</h2>
                <p className="text-slate-300">Contact our experts today for a free consultation.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                 <div className="p-6 bg-slate-800/50 rounded-xl">
                    <Phone className="mx-auto text-orange-400 mb-4" size={24} />
                    <h4 className="font-bold font-heading mb-1">Call Us</h4>
                    <p className="text-slate-400">+1 (555) 123-4567</p>
                 </div>
                 <div className="p-6 bg-slate-800/50 rounded-xl">
                    <Send className="mx-auto text-orange-400 mb-4" size={24} />
                    <h4 className="font-bold font-heading mb-1">Email Us</h4>
                    <p className="text-slate-400">admissions@crossea.edu</p>
                 </div>
                 <div className="p-6 bg-slate-800/50 rounded-xl">
                    <MapPin className="mx-auto text-orange-400 mb-4" size={24} />
                    <h4 className="font-bold font-heading mb-1">Visit Us</h4>
                    <p className="text-slate-400">123 Education Lane, NY</p>
                 </div>
              </div>
           </div>
         </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-12 border-t border-slate-900 text-slate-400 text-sm text-center">
        <div className="container mx-auto px-6">
           <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">C</div>
            <span className="text-xl font-heading font-bold text-white">CROSSEA</span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 mb-8 font-medium">
            <button onClick={() => onViewChange('landing', 'home')} className="hover:text-orange-500 transition-colors">Home</button>
            <button onClick={() => onViewChange('landing', 'about')} className="hover:text-orange-500 transition-colors">About</button>
            <button onClick={() => onViewChange('landing', 'services')} className="hover:text-orange-500 transition-colors">Services</button>
            <button onClick={() => onViewChange('landing', 'contact')} className="text-orange-500 font-bold hover:text-orange-400 transition-colors">Contact Us</button>
          </div>

          <p>&copy; 2025 Crossea Abroad Education.</p>
        </div>
      </footer>
    </>
  );
};

// --- AUTH ---

const AuthLayout = ({ children, title }) => (
  <div className="min-h-screen pt-24 pb-12 bg-orange-50 flex flex-col items-center justify-center px-6">
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-orange-100">
      <div className="text-center mb-8">
        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg shadow-orange-500/30">C</div>
        <h2 className="text-2xl font-heading font-bold text-slate-900">{title}</h2>
      </div>
      {children}
    </div>
  </div>
);

const RegisterPage = ({ onViewChange }) => (
  <AuthLayout title="Create Account">
    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onViewChange('login'); }}>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Full Name</label>
        <div className="relative">
          <User className="absolute left-3 top-3 text-slate-400" size={18} />
          <input type="text" className="w-full pl-10 bg-slate-50 border border-slate-200 rounded-lg p-3 focus:border-orange-500 outline-none font-medium" placeholder="John Doe" required />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email</label>
        <div className="relative">
          <Send className="absolute left-3 top-3 text-slate-400" size={18} />
          <input type="email" className="w-full pl-10 bg-slate-50 border border-slate-200 rounded-lg p-3 focus:border-orange-500 outline-none font-medium" placeholder="john@example.com" required />
        </div>
      </div>
      <button className="w-full py-3 bg-orange-500 rounded-lg text-white font-heading font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20">Register</button>
    </form>
    <div className="mt-6 text-center text-sm text-slate-500">
        Already have an account? <button onClick={() => onViewChange('login')} className="text-orange-600 font-bold hover:underline">Login</button>
    </div>
  </AuthLayout>
);

const LoginPage = ({ onViewChange }) => (
  <AuthLayout title="Welcome Back">
     <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onViewChange('user'); }}>
      <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Email</label>
        <div className="relative">
          <Send className="absolute left-3 top-3 text-slate-400" size={18} />
          <input type="email" className="w-full pl-10 bg-slate-50 border border-slate-200 rounded-lg p-3 focus:border-orange-500 outline-none font-medium" placeholder="admin@crossea.edu" required />
        </div>
      </div>
       <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-slate-400" size={18} />
            <input type="password" className="w-full pl-10 bg-slate-50 border border-slate-200 rounded-lg p-3 focus:border-orange-500 outline-none" placeholder="••••••••" required />
          </div>
        </div>
      <button className="w-full py-3 bg-orange-500 rounded-lg text-white font-heading font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20">Login</button>
    </form>
     <div className="mt-6 text-center text-sm text-slate-500">
        Don't have an account? <button onClick={() => onViewChange('register')} className="text-orange-600 font-bold hover:underline">Register</button>
      </div>
  </AuthLayout>
);

// --- COMPLETED STUDENT PORTAL ---

const UserPortal = ({ onViewChange }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [documents, setDocuments] = useState([
    { id: 1, name: "Passport Copy", type: "PDF", status: "Verified", date: "Oct 12, 2025" },
    { id: 2, name: "University Transcripts", type: "PDF", status: "Verified", date: "Oct 12, 2025" },
    { id: 3, name: "Statement of Purpose", type: "DOCX", status: "Pending", date: "Oct 14, 2025" },
  ]);

  const handleFileUpload = () => {
    // Simulating upload
    const newDoc = { 
      id: documents.length + 1, 
      name: "New Uploaded Document.pdf", 
      type: "PDF", 
      status: "Pending", 
      date: new Date().toLocaleDateString() 
    };
    setDocuments([...documents, newDoc]);
    alert("Document uploaded successfully!");
  };

  const SidebarItem = ({ id, icon: Icon, label }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === id ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
    >
      <Icon size={20} /> {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-900 flex text-slate-200 font-sans">
      {/* Sidebar */}
      <div className="w-64 border-r border-slate-800 p-6 flex flex-col hidden md:flex">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">C</div>
          <span className="text-xl font-heading font-bold text-white">Portal</span>
        </div>
        <div className="space-y-2 flex-1">
          <SidebarItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <SidebarItem id="profile" icon={User} label="My Profile" />
          <SidebarItem id="documents" icon={FileText} label="My Documents" />
        </div>
        <button onClick={() => onViewChange('landing')} className="flex items-center gap-2 text-slate-400 hover:text-white mt-auto">
          <LogOut size={18}/> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-slate-50 text-slate-800 rounded-tl-[40px] overflow-hidden flex flex-col relative">
         <div className="p-8 border-b border-slate-200 bg-white flex justify-between items-center shadow-sm">
            <h2 className="text-2xl font-heading font-bold text-slate-900">
              {activeTab === 'dashboard' && 'Welcome Back, John!'}
              {activeTab === 'profile' && 'Student Profile'}
              {activeTab === 'documents' && 'Document Center'}
            </h2>
            <div className="flex items-center gap-4">
               <button className="p-2 bg-slate-100 rounded-full text-slate-500 hover:text-orange-500"><Bell size={20} /></button>
               <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">JD</div>
            </div>
         </div>

         <div className="p-8 overflow-y-auto flex-1">
            {/* DASHBOARD VIEW */}
            {activeTab === 'dashboard' && (
              <>
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <h3 className="text-slate-500 text-xs font-bold uppercase mb-2">Application Status</h3>
                      <p className="text-2xl font-bold text-orange-500 flex items-center gap-2">
                        In Review <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
                      </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <h3 className="text-slate-500 text-xs font-bold uppercase mb-2">Pending Actions</h3>
                      <p className="text-2xl font-bold text-slate-900">1 Document</p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                      <h3 className="text-slate-500 text-xs font-bold uppercase mb-2">University</h3>
                      <p className="text-2xl font-bold text-slate-900">Stanford Univ.</p>
                  </div>
                </div>
                
                <h3 className="font-heading font-bold text-lg mb-4">Recent Activity</h3>
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 divide-y divide-slate-100">
                   {[
                     { text: "Application submitted to Stanford University", date: "2 days ago" },
                     { text: "Passport copy verified by admin", date: "5 days ago" },
                     { text: "Profile created successfully", date: "1 week ago" }
                   ].map((item, i) => (
                     <div key={i} className="p-4 flex justify-between items-center hover:bg-slate-50">
                        <span className="font-medium text-slate-700">{item.text}</span>
                        <span className="text-xs text-slate-400">{item.date}</span>
                     </div>
                   ))}
                </div>
              </>
            )}

            {/* DOCUMENTS VIEW */}
            {activeTab === 'documents' && (
               <div className="max-w-4xl">
                  <div className="flex justify-between items-center mb-6">
                     <p className="text-slate-500">Manage your application documents securely.</p>
                     <button 
                        onClick={handleFileUpload}
                        className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-500/20"
                     >
                        <Upload size={18} /> Upload Document
                     </button>
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                     <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                           <tr>
                              <th className="p-4 text-xs font-bold uppercase text-slate-500">Document Name</th>
                              <th className="p-4 text-xs font-bold uppercase text-slate-500">Type</th>
                              <th className="p-4 text-xs font-bold uppercase text-slate-500">Status</th>
                              <th className="p-4 text-xs font-bold uppercase text-slate-500">Action</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                           {documents.map((doc) => (
                              <tr key={doc.id} className="hover:bg-slate-50">
                                 <td className="p-4 font-medium flex items-center gap-3">
                                    <FileText size={18} className="text-orange-400" /> {doc.name}
                                 </td>
                                 <td className="p-4 text-sm text-slate-500">{doc.type}</td>
                                 <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${doc.status === 'Verified' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                       {doc.status}
                                    </span>
                                 </td>
                                 <td className="p-4 flex gap-3 text-slate-400">
                                    <button className="hover:text-blue-500"><Eye size={18} /></button>
                                    <button className="hover:text-red-500"><Trash2 size={18} /></button>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                     {documents.length === 0 && <div className="p-8 text-center text-slate-500">No documents uploaded yet.</div>}
                  </div>
               </div>
            )}

            {/* PROFILE VIEW */}
            {activeTab === 'profile' && (
               <div className="max-w-3xl bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                  <div className="flex items-center gap-6 mb-8">
                     <div className="w-24 h-24 bg-slate-200 rounded-full overflow-hidden">
                        <img src="https://via.placeholder.com/150" alt="Profile" className="w-full h-full object-cover" />
                     </div>
                     <div>
                        <h2 className="text-xl font-bold font-heading">John Doe</h2>
                        <p className="text-slate-500">Student ID: CSE-2025-001</p>
                        <button className="text-orange-500 text-sm font-bold mt-2 hover:underline">Change Photo</button>
                     </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                     <div className="space-y-4">
                        <h3 className="font-bold text-slate-900 border-b pb-2">Personal Details</h3>
                        <div>
                           <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                           <input type="text" value="John Doe" readOnly className="w-full mt-1 p-2 bg-slate-50 border border-slate-200 rounded text-slate-700" />
                        </div>
                        <div>
                           <label className="text-xs font-bold text-slate-400 uppercase">Email</label>
                           <input type="email" value="john@example.com" readOnly className="w-full mt-1 p-2 bg-slate-50 border border-slate-200 rounded text-slate-700" />
                        </div>
                        <div>
                           <label className="text-xs font-bold text-slate-400 uppercase">Phone</label>
                           <input type="tel" value="+1 234 567 890" readOnly className="w-full mt-1 p-2 bg-slate-50 border border-slate-200 rounded text-slate-700" />
                        </div>
                     </div>
                     <div className="space-y-4">
                        <h3 className="font-bold text-slate-900 border-b pb-2">Academic Goals</h3>
                         <div>
                           <label className="text-xs font-bold text-slate-400 uppercase">Target Country</label>
                           <input type="text" value="USA" readOnly className="w-full mt-1 p-2 bg-slate-50 border border-slate-200 rounded text-slate-700" />
                        </div>
                        <div>
                           <label className="text-xs font-bold text-slate-400 uppercase">Target Degree</label>
                           <input type="text" value="Masters in Computer Science" readOnly className="w-full mt-1 p-2 bg-slate-50 border border-slate-200 rounded text-slate-700" />
                        </div>
                        <div>
                           <label className="text-xs font-bold text-slate-400 uppercase">Intake</label>
                           <input type="text" value="Fall 2025" readOnly className="w-full mt-1 p-2 bg-slate-50 border border-slate-200 rounded text-slate-700" />
                        </div>
                     </div>
                  </div>
                  <div className="mt-8 flex justify-end">
                     <button className="px-6 py-2 bg-slate-800 text-white font-bold rounded-lg hover:bg-slate-900">Edit Profile</button>
                  </div>
               </div>
            )}
         </div>
      </div>
    </div>
  );
};

const AdminPortal = ({ onViewChange }) => (
   <div className="min-h-screen bg-slate-50 p-8">
     <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-slate-900">Admin Portal</h1>
            <p className="text-slate-500">Overview of student applications.</p>
          </div>
           <button onClick={() => onViewChange('landing')} className="flex items-center gap-2 text-slate-500 hover:text-orange-500 font-bold"><LogOut size={18}/> Logout</button>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
               <h3 className="text-xs font-bold text-slate-400 uppercase">Total Students</h3>
               <p className="text-3xl font-bold text-slate-900">1,240</p>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
               <h3 className="text-xs font-bold text-slate-400 uppercase">Pending Review</h3>
               <p className="text-3xl font-bold text-orange-500">42</p>
           </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
               <h3 className="text-xs font-bold text-slate-400 uppercase">Visa Approved</h3>
               <p className="text-3xl font-bold text-green-500">856</p>
           </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
           <h2 className="text-xl font-bold mb-6">Recent Applications</h2>
           <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                 <tr>
                    <th className="p-4">Student</th>
                    <th className="p-4">Destination</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                 <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-800">Alice Smith</td>
                    <td className="p-4">USA (Stanford)</td>
                    <td className="p-4 text-orange-500 font-bold">Reviewing</td>
                    <td className="p-4 text-blue-500 font-bold cursor-pointer hover:underline">View</td>
                 </tr>
                 <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-800">Bob Johnson</td>
                    <td className="p-4">UK (Oxford)</td>
                    <td className="p-4 text-green-500 font-bold">Approved</td>
                    <td className="p-4 text-blue-500 font-bold cursor-pointer hover:underline">View</td>
                 </tr>
                 <tr className="hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-800">Charlie Davis</td>
                    <td className="p-4">Canada (Toronto)</td>
                    <td className="p-4 text-red-500 font-bold">Docs Missing</td>
                    <td className="p-4 text-blue-500 font-bold cursor-pointer hover:underline">View</td>
                 </tr>
              </tbody>
           </table>
        </div>
     </div>
  </div>
);

// --- MAIN APP ---

const App = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [loading, setLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const handleViewChange = (view, hash = null) => {
    setCurrentView(view);
    if (view === 'landing' && hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  };

  const handleDestClick = (country) => {
    setLoading(true);
    setTimeout(() => {
      setSelectedCountry(country);
      setCurrentView('universities');
      setLoading(false);
      window.scrollTo(0, 0);
    }, 2000); 
  };

  const handleServiceClick = (service) => {
    setSelectedService(service);
  };

  return (
    <div className="text-slate-800 bg-white min-h-screen relative">
      <GlobalStyles />
      
      {loading && <LoadingScreen text={`Flying to ${selectedCountry || 'Destination'}...`} />}
      
      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <ServiceDetailModal 
            service={selectedService} 
            onClose={() => setSelectedService(null)} 
          />
        )}
      </AnimatePresence>

      {/* Navbar always visible except on loading */}
      {!loading && ['landing', 'login', 'register', 'universities'].includes(currentView) && (
        <Navbar onViewChange={handleViewChange} currentView={currentView} />
      )}

      {currentView === 'landing' && (
        <LandingPage 
          onViewChange={handleViewChange} 
          onServiceClick={handleServiceClick}
          onDestClick={handleDestClick}
        />
      )}
      
      {currentView === 'universities' && (
        <UniversitiesList 
          country={selectedCountry} 
          onBack={() => setCurrentView('landing')} 
        />
      )}

      {currentView === 'register' && <RegisterPage onViewChange={handleViewChange} />}
      {currentView === 'login' && <LoginPage onViewChange={handleViewChange} />}
      {currentView === 'user' && <UserPortal onViewChange={handleViewChange} />}
      {currentView === 'admin' && <AdminPortal onViewChange={handleViewChange} />}
    </div>
  );
};

export default App;