import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ChevronRight, Menu, MapPin, Phone, ArrowUpRight, MousePointer2 } from "lucide-react";
import Showcase from "./components/Showcase";
import Inventory from "./components/Inventory";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Our Collection", type: "page" },
  { name: "About Us", href: "#members" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
  { name: "Investors", href: "#" },
];

const specs = [
  { val: "$715", label: "Starting / Day" },
  { val: "Elite", label: "Collection" },
  { val: "DMV", label: "Coverage" },
  { val: "24/7", label: "Support" },
];

export default function App() {
  const [showInventory, setShowInventory] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
<div className="relative bg-black font-sans selection:bg-orange-500 selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-100 flex items-center justify-between px-10 py-10 md:px-16 md:py-8 bg-linear-to-b from-luxury-black to-transparent pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center pointer-events-auto"
        >
          <img 
            src="https://static.wixstatic.com/media/dfb3c4_844d98727e4c4747a0276bb70b58193d~mv2.jpg/v1/fill/w_558,h_106,al_c,lg_1,q_80,enc_avif,quality_auto/IMG_9202_JPG.jpg" 
            alt="Exotic Escapes Logo" 
            className="h-12 md:h-14 w-auto object-contain pointer-events-auto"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="hidden md:flex items-center gap-10 pointer-events-auto">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.type === "page") {
                  e.preventDefault();
                  setShowInventory(true);
                }
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              whileHover={{ opacity: 1 }}
              transition={{ delay: 0.1 * i }}
              className="text-[11px] uppercase tracking-[0.1em] font-bold text-white transition-opacity cursor-pointer"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden pointer-events-auto"
        >
          <button>
            <Menu size={24} />
          </button>
        </motion.div>
      </nav>

      {/* Hero Content */}
      <motion.div 
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative z-20 min-h-screen overflow-hidden"
      >
        {/* Background large text */}
        <div className="absolute top-[15%] left-[45%] z-0 pointer-events-none select-none">
          <span className="text-[180px] font-black text-white/[0.02] leading-none uppercase">
            EST. 2025
          </span>
        </div>

        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0 opacity-40">
          <motion.div
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative w-full h-full"
          >
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000"
              alt="Porsche 911 in the city"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-linear-to-b from-luxury-black/80 via-transparent to-luxury-black" />
          </motion.div>
        </div>

        <main className="relative z-20 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-16 px-10 py-10 md:px-16 md:pb-16 max-w-[1400px] mx-auto h-screen items-end">
          {/* Left Section */}
          <div className="flex flex-col justify-end pb-20">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <p className="font-serif text-xs uppercase tracking-[0.5em] text-accent mb-6 leading-none">
                DMV / Maryland / Virginia
              </p>
              <h1 className="text-6xl md:text-7xl lg:text-[88px] font-bold leading-[0.9] uppercase tracking-[-3px] mb-8">
                Escape <span className="text-outline block mt-2">Ordinary</span> Today.
              </h1>
              <p className="text-white/60 text-base leading-relaxed max-w-[420px] mb-12 font-light">
                Discover our exclusive collection of premium cars, each delivering outstanding performance and elegance. Experience the DMV the right of way.
              </p>
              
              <div className="flex items-center gap-8">
                <button 
                  onClick={() => setShowInventory(true)}
                  className="bg-white text-luxury-black px-10 py-5 text-sm font-bold uppercase tracking-[0.1em] hover:bg-accent transition-colors pointer-events-auto"
                >
                  View Inventory
                </button>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-white/30">Scroll to Explore</span>
                  <motion.div 
                    animate={{ y: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-px h-10 bg-accent/40 mx-auto"
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Section (Visual + Specs) */}
          <div className="relative flex flex-col justify-end items-end h-full min-h-[400px] pb-20">
            {/* Visual Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="w-full h-[85%] bg-linear-to-br from-white/10 to-transparent border border-white/10 rounded-sm relative overflow-hidden group"
            >
              <img 
                src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200" 
                alt="Lamborghini Feature" 
                className="w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-luxury-black/60 to-transparent" />
              
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="font-serif italic text-white/5 text-4xl tracking-[0.1em] uppercase group-hover:opacity-0 transition-opacity">
                  Elite Collection
                </span>
              </div>
              
              <div className="absolute top-0 right-0 grid grid-cols-2 bg-luxury-grey/60 backdrop-blur-md border-l border-b border-white/10 z-10">
                {specs.map((spec, i) => (
                  <div key={i} className="px-6 py-6 w-[130px] border-r border-b border-white/5 last:border-r-0">
                    <p className="font-bold text-lg mb-1">{spec.val}</p>
                    <p className="text-[10px] uppercase tracking-[0.1em] text-white/50">{spec.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </main>
      </motion.div>

      {/* Services Section */}
      <section id="services" className="relative z-20 py-32 bg-linear-to-b from-luxury-black to-[#0F0F10] px-10 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-20">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-4 block">Elite Services</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase leading-none">Designed for <br/> <span className="text-white/30 text-outline">Perfection.</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {[
              { title: "VIP Concierge", desc: "Private delivery to Gaithersburg, DC, or your custom location. 24/7 dedicated support for every mile.", icon: <MousePointer2 className="text-accent" /> },
              { title: "Airport Seamless", desc: "DCA, IAD & BWI terminal-side delivery. Forget the counters; your car is waiting at the curb with a personal handler.", icon: <MapPin className="text-accent" /> },
              { title: "Professional Chauffeur", desc: "Unarmed and Armed security transport options available. Elite drivers providing discretion across the DMV.", icon: <ArrowUpRight className="text-accent" /> },
            ].map((service, i) => (
              <div key={i} className="group p-12 border border-white/5 hover:border-accent/40 bg-white/[0.02] transition-editorial relative overflow-hidden">
                <div className="mb-8 p-4 bg-white/5 w-fit rounded-sm group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{service.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed mb-10">{service.desc}</p>
                <div className="text-[10px] font-bold uppercase tracking-widest group-hover:text-accent transition-colors flex items-center gap-2">
                  Learn More <ChevronRight size={12} />
                </div>
                {/* Subtle depth Number */}
                <span className="absolute -bottom-4 -right-4 text-6xl font-black text-white/[0.03] select-none">0{i+1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Legacy Section */}
      <section id="members" className="relative z-20 py-32 md:py-48 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-[1400px] mx-auto px-10 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="aspect-3/4 w-full bg-luxury-grey relative overflow-hidden border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200" 
                alt="Premium Exotic Car Detail" 
                className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-tr from-luxury-black via-transparent to-transparent opacity-40" />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 border border-accent/20 flex flex-col items-center justify-center bg-luxury-black/80 backdrop-blur-xl p-10">
              <span className="text-5xl font-bold mb-2 tracking-tighter">15+</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 text-center">DMV's Premier Collection</span>
            </div>
          </div>

          <div className="relative">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-accent mb-6 block">About Us</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase leading-[0.85] mb-10">Escape <br/> <span className="text-accent italic">Ordinary.</span></h2>
            <p className="text-white/60 text-lg leading-relaxed mb-12 font-light">
              At Exotic Escapes, we share a passion for luxury cars and a deep love for the driving experience. As a trusted luxury vehicle rental service in the DMV area, we pride ourselves on offering the latest, most exclusive cars.
            </p>
            <div className="grid grid-cols-2 gap-8 mb-12 border-y border-white/10 py-10">
              <div>
                <p className="font-bold text-2xl mb-1 tracking-tighter">48h</p>
                <p className="text-[10px] uppercase tracking-widest text-white/30">Average Lead Time</p>
              </div>
              <div>
                <p className="font-bold text-2xl mb-1 tracking-tighter">100%</p>
                <p className="text-[10px] uppercase tracking-widest text-white/30">Client Discretion</p>
              </div>
            </div>
            <button className="group flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] border-b border-accent pb-2 hover:gap-8 transition-all">
              Join the Collective <ArrowUpRight className="text-accent" />
            </button>
          </div>
        </div>
      </section>

      {/* Fleet Showcase */}
      <div id="fleet">
        <Showcase />
      </div>

      {/* Reviews / Experience */}
      <section className="relative z-20 py-32 bg-white/5 backdrop-blur-xs">
        <div className="max-w-[1400px] mx-auto px-10 md:px-16 text-center">
            <h2 className="text-6xl md:text-9xl font-black text-white/[0.05] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none uppercase">Escape</h2>
            <div className="relative z-10 max-w-2xl mx-auto">
                <p className="text-2xl md:text-3xl font-serif leading-relaxed italic mb-8">"The only company I trust for my DMV stays. The Lamborghini was pristine, and the delivery was flawlessly handled on the tarmac at IAD."</p>
                <div className="flex flex-col items-center">
                    <div className="w-12 h-px bg-accent mb-4" />
                    <span className="text-sm font-bold uppercase tracking-[0.3em]">Julian V.</span>
                    <span className="text-[10px] text-white/30 tracking-widest uppercase mt-1">Founding Member</span>
                </div>
            </div>
        </div>
      </section>

      {/* Footer / Contact simple */}
      <footer id="contact" className="relative z-20 bg-linear-to-t from-black to-luxury-black border-t border-white/10 px-10 pt-32 pb-20 md:px-16">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <img 
              src="https://static.wixstatic.com/media/dfb3c4_844d98727e4c4747a0276bb70b58193d~mv2.jpg/v1/fill/w_558,h_106,al_c,lg_1,q_80,enc_avif,quality_auto/IMG_9202_JPG.jpg" 
              alt="Exotic Escapes Logo" 
              className="h-10 w-auto object-contain mb-8 block"
              referrerPolicy="no-referrer"
            />
            <p className="text-white/40 text-[11px] leading-relaxed max-w-[240px] uppercase tracking-widest mb-10">
              Escape Ordinary. The latest, most exclusive cars to satisfy the desires of true car enthusiasts.
            </p>
            <div className="flex gap-4">
               <div className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-accent transition-editorial cursor-pointer group">
                <span className="text-[10px] font-bold group-hover:text-accent">IG</span>
               </div>
               <div className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-accent transition-editorial cursor-pointer group">
                <span className="text-[10px] font-bold group-hover:text-accent">X</span>
               </div>
               <div className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-accent transition-editorial cursor-pointer group">
                <span className="text-[10px] font-bold group-hover:text-accent">YT</span>
               </div>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-10 text-accent">Availability</h4>
            <div className="flex flex-col gap-6 text-[11px] font-bold uppercase tracking-widest text-white/50">
              <a href="#" className="hover:text-white transition-colors">Economic Performance</a>
              <a href="#" className="hover:text-white transition-colors">Exotic Fleet</a>
              <a href="#" className="hover:text-white transition-colors">Hyper-Exclusive</a>
              <a href="#" className="hover:text-white transition-colors">Membership Perks</a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-10 text-accent">Contact</h4>
            <div className="flex flex-col gap-6 text-[11px] uppercase tracking-widest text-white/40">
              <p>7917 Cessna Ave Gaithersburg MD 20879</p>
              <p>exoticescapesrentals@gmail.com</p>
              <p>DCA / IAD / BWI Airport Service</p>
              <p>DMV Region Delivery</p>
            </div>
          </div>

          <div className="bg-white/5 p-10 border border-white/10 rounded-sm">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8 text-accent">Reservations</h4>
            <p className="text-sm font-bold mb-6 tracking-widest uppercase">443-332-8879</p>
            <button className="w-full py-4 border border-accent text-accent text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-accent hover:text-black transition-all">
              Request Inquiry
            </button>
          </div>
        </div>
        
        <div className="max-w-[1400px] mx-auto border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
<p className="text-[9px] uppercase tracking-[0.4em] text-white/20">&copy; 2025 EXOTIC ESCAPES. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-10">
            <a href="#" className="text-[9px] uppercase tracking-[0.4em] text-white/20 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[9px] uppercase tracking-[0.4em] text-white/20 hover:text-white transition-colors">Terms of Fleet</a>
          </div>
        </div>
      </footer>

      {/* Grid Lines */}
      <div className="fixed inset-0 z-10 pointer-events-none opacity-[0.03]">
        <div className="w-full h-full border-x border-white mx-auto max-w-[1400px] flex justify-between">
          <div className="border-r border-white h-full w-1/4" />
          <div className="border-r border-white h-full w-1/4" />
          <div className="border-r border-white h-full w-1/4" />
        </div>
      </div>

      {/* Full Fleet Overlay */}
      <AnimatePresence>
        {showInventory && (
          <Inventory onClose={() => setShowInventory(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}



