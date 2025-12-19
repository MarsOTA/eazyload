import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, ArrowRight, ShieldCheck, Leaf, Coins, Truck, Clock, Calendar, ArrowDownCircle, Package } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Trip } from '../types';
import { API_URL } from '../config';
import { MOCK_TRIPS } from '../constants'; // Fallback
import { HeroScene } from '../components/HeroScene';
import { useContent } from '../context/ContentContext';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { content } = useContent(); // Hook content
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [scrollY, setScrollY] = useState(0);
  const [visibleItems, setVisibleItems] = useState(4); // For pagination

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await fetch(`${API_URL}/trips`);
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setTrips(data);
      } catch (e) {
        console.warn("Backend offline, using mocks");
        // Duplicate mock trips to simulate more data for pagination
        setTrips([...MOCK_TRIPS, ...MOCK_TRIPS, ...MOCK_TRIPS]); 
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

  // Parallax scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Filter trips based on search term
  const filteredTrips = trips.filter(trip => 
    trip.from.toLowerCase().includes(searchTerm.toLowerCase()) || 
    trip.to.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleLoadMore = () => {
    setVisibleItems(prev => prev + 4);
  };

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Custom styles for animations */}
      <style>{`
        @keyframes gradient-xy {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-xy {
          animation: gradient-xy 15s ease infinite;
          background-size: 200% 200%;
        }
      `}</style>

      {/* 
        WRAPPER FOR HERO + TABLE SECTION 
      */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#0f4c5c] via-[#2a9d8f] to-[#0f4c5c] animate-gradient-xy">
        
        {/* 1. PARALLAX DOTS BACKGROUND */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
           {/* Generate some random dots */}
           {[...Array(20)].map((_, i) => {
             // Deterministic random positions based on index
             const left = (i * 17) % 100; 
             const top = (i * 23) % 100;
             const size = (i % 3) + 2; // 2px to 4px
             const speed = (i % 5) * 0.1 + 0.1; // Parallax speed factor

             return (
               <div 
                 key={i}
                 className="absolute rounded-full bg-white opacity-20"
                 style={{
                   left: `${left}%`,
                   top: `${top}%`,
                   width: `${size}px`,
                   height: `${size}px`,
                   transform: `translateY(${scrollY * speed}px)`,
                   transition: 'transform 0.1s linear'
                 }}
               />
             );
           })}
        </div>

        {/* 2. DASHED PATHS ANIMATION (Visible on Mobile) */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
           <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <defs>
                 <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="white" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="white" stopOpacity="0.1" />
                 </linearGradient>
              </defs>

              {/* Path 1: Curving across top (Mobile/Desktop) */}
              <path id="path1" d="M -100 150 Q 150 50 400 300 T 1200 100" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="10, 10" />
              <circle r="4" fill="#ffc107">
                  <animateMotion dur="12s" repeatCount="indefinite" calcMode="linear">
                     <mpath href="#path1"/>
                  </animateMotion>
              </circle>
              {/* Delayed dot on Path 1 */}
              <circle r="3" fill="#ffffff" opacity="0.7">
                  <animateMotion dur="12s" begin="2s" repeatCount="indefinite" calcMode="linear">
                     <mpath href="#path1"/>
                  </animateMotion>
              </circle>

              {/* Path 2: Vertical curve suitable for Mobile scroll feeling */}
              <path id="path2" d="M 50 -50 Q 200 400 50 800" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="10, 10" />
              <circle r="3" fill="#fb8500">
                  <animateMotion dur="15s" repeatCount="indefinite" calcMode="linear">
                     <mpath href="#path2"/>
                  </animateMotion>
              </circle>

              {/* Path 3: Bottom swoosh */}
              <path id="path3" d="M -100 600 Q 300 800 600 500 T 1500 700" fill="none" stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="10, 10" />
              <circle r="5" fill="#ffffff">
                  <animateMotion dur="18s" repeatCount="indefinite" calcMode="linear">
                     <mpath href="#path3"/>
                  </animateMotion>
              </circle>
           </svg>
        </div>

        {/* HERO CONTENT */}
        <section className="relative pt-24 pb-20 md:pb-40 lg:pb-52 flex items-center z-10 min-h-[60vh]">
            <div className="container mx-auto px-4 relative">
              {/* 70% - 30% Grid Split */}
              <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 items-center">
                
                {/* Left Col: Text (70% = col-span-7) */}
                <div className="text-left lg:col-span-7">
                    <div className="p-4 md:p-0">
                      <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-white mb-6 uppercase tracking-tight leading-none max-w-5xl drop-shadow-lg">
                          Risparmia sul trasporto <br/>
                          <span className="text-eezy-yellow">sfrutta le tratte a vuoto</span>
                      </h1>
                      <p className="text-white/90 max-w-2xl mb-8 text-xl md:text-2xl font-medium drop-shadow-md leading-relaxed">
                          {content.hero.subtitle}
                      </p>
                    </div>
                </div>

                {/* Right Col: Map Scene (30% = col-span-3) */}
                <div className="h-full flex items-center justify-center lg:col-span-3 hidden md:flex">
                   <div className="w-full flex justify-center scale-110">
                       <HeroScene />
                   </div>
                </div>

              </div>
            </div>
        </section>

        {/* TABLE SECTION */}
        <section id="trips-table" className="relative pb-24 z-10">
            <div className="container mx-auto px-4 relative">
              
              {/* Floating Container */}
              <div className="-mt-12 md:-mt-32 lg:-mt-40 bg-white rounded-3xl shadow-2xl overflow-hidden max-w-7xl mx-auto border border-gray-200 ring-1 ring-black/5">
                 
                 {/* Header Layout - REDESIGNED */}
                 <div className="bg-white/90 backdrop-blur-sm p-6 border-b border-gray-100 flex flex-wrap md:flex-nowrap items-center justify-between gap-4 md:gap-6">
                    
                    {/* Left: Icon & Title */}
                    <div className="flex items-center gap-3 flex-shrink-0 w-full md:w-auto">
                        <h3 className="font-display font-bold text-eezy-dark uppercase text-xl leading-tight">
                           Tratte in partenza
                        </h3>
                         <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-600 rounded-full border border-green-100 shadow-sm">
                           <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
                           </span>
                           <span className="font-black text-[10px] tracking-widest uppercase">LIVE</span>
                        </div>
                    </div>

                    {/* Center: Search Field - Decreased Width */}
                    <div className="relative w-full md:w-96 mx-auto order-3 md:order-2">
                       <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                       <input 
                         type="text" 
                         placeholder="Cerca partenza o destinazione..." 
                         value={searchTerm}
                         onChange={(e) => setSearchTerm(e.target.value)}
                         className="w-full pl-12 pr-6 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-eezy-yellow focus:border-transparent outline-none transition-all shadow-inner"
                       />
                    </div>

                    {/* Right: Action Button - Transparent with SOLID Yellow Border */}
                    <div className="flex-shrink-0 order-2 md:order-3 w-full md:w-auto text-right md:text-left">
                       <Button 
                          className="!bg-transparent text-eezy-dark hover:bg-eezy-yellow hover:text-white whitespace-nowrap px-6 py-2 w-full md:w-auto transition-colors duration-200 shadow-none"
                          style={{ border: '2px solid #ffc107' }}
                       >
                          Guarda tutti
                       </Button>
                    </div>
                 </div>

                {/* DESKTOP LIST VIEW (Hidden on Mobile) - Replaces Table */}
                <div className="hidden md:flex flex-col gap-3 bg-white p-4">
                  {loading ? (
                    <div className="text-center py-12 text-gray-400">Ricerca viaggi in corso...</div>
                  ) : filteredTrips.length === 0 ? (
                    <div className="text-center py-12 text-gray-400">Nessun carico trovato.</div>
                  ) : (
                    <>
                      {filteredTrips.slice(0, visibleItems).map((trip, idx) => (
                        <div 
                          key={`${trip.id}-${idx}`} 
                          onClick={() => navigate(`/trip/${trip.id}`)}
                          className="flex items-center justify-between p-6 bg-white border border-gray-100 rounded-2xl hover:shadow-xl hover:border-eezy-yellow/50 transition-all cursor-pointer group"
                        >
                          {/* Route Info - Font size reduced to text-lg */}
                          <div className="flex items-center gap-6 flex-[2]">
                              {/* From */}
                              <div className="flex flex-col min-w-[150px] text-left">
                                  <span className="font-black text-lg text-eezy-dark leading-tight uppercase">{trip.from}</span>
                              </div>

                              {/* Dashed Arrow Connector */}
                              <div className="flex items-center flex-1 px-2 opacity-60">
                                 <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                                 <div className="h-px flex-1 border-t-2 border-dashed border-gray-300 mx-2"></div>
                                 <MapPin className="w-5 h-5 text-eezy-yellow shrink-0 -mt-1" fill="#ffc107" />
                              </div>

                              {/* To */}
                              <div className="flex flex-col min-w-[150px] text-left">
                                  <span className="font-black text-lg text-eezy-dark leading-tight uppercase">{trip.to}</span>
                              </div>
                          </div>

                          {/* Date & Specs - Removed Time */}
                          <div className="flex items-center gap-8 flex-1 border-l-2 border-gray-100 pl-8">
                              <div className="flex flex-col gap-1">
                                 <div className="flex items-center gap-2 text-sm font-bold text-gray-600">
                                   <Calendar className="w-4 h-4 text-eezy-yellow" /> {trip.date}
                                 </div>
                              </div>
                              
                              <div className="flex flex-col items-start gap-1">
                                 <span className="bg-blue-50 text-blue-700 py-1 px-3 rounded-md text-xs font-bold uppercase tracking-tight whitespace-nowrap border border-blue-100">
                                   {trip.spaceAvailable}
                                 </span>
                                 <span className="text-[10px] text-gray-400 uppercase font-bold truncate max-w-[100px]">{trip.vehicleType}</span>
                              </div>
                          </div>

                          {/* Price & Action */}
                          <div className="flex items-center gap-6 pl-8 border-l-2 border-gray-100">
                              <div className="text-right">
                                 <span className="block font-black text-3xl text-eezy-dark leading-none">€{trip.price}</span>
                                 <span className="text-[10px] text-gray-400 font-bold uppercase">per unità</span>
                              </div>
                              <Button size="md" className="bg-eezy-dark text-white hover:bg-black shadow-md whitespace-nowrap">
                                 Prenota
                              </Button>
                          </div>
                        </div>
                      ))}
                      
                      {/* Load More Button */}
                      {visibleItems < filteredTrips.length && (
                        <div className="text-center pt-6 pb-2">
                           <button 
                             onClick={handleLoadMore}
                             className="text-gray-400 hover:text-eezy-dark font-bold text-sm flex items-center justify-center gap-2 mx-auto transition-colors"
                           >
                             <ArrowDownCircle className="w-5 h-5" /> Vedi altri risultati
                           </button>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* MOBILE CARD VIEW (Visible only on Mobile) */}
                <div className="md:hidden bg-gray-50 p-4 space-y-4">
                  {loading ? (
                     <div className="text-center py-12 text-gray-400">Ricerca viaggi in corso...</div>
                  ) : filteredTrips.length === 0 ? (
                     <div className="text-center py-12 text-gray-400">Nessun carico trovato.</div>
                  ) : (
                    <>
                      {filteredTrips.slice(0, visibleItems).map((trip, idx) => (
                         <div 
                            key={`${trip.id}-${idx}-mobile`} 
                            onClick={() => navigate(`/trip/${trip.id}`)}
                            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 active:scale-[0.98] transition-transform"
                         >
                            <div className="flex justify-between items-start mb-4">
                               <div className="space-y-3 w-full">
                                  <div className="flex items-center gap-3">
                                     <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                                     <p className="font-bold text-eezy-dark text-base leading-tight uppercase">{trip.from}</p>
                                  </div>
                                  
                                  {/* Mobile Dashed Arrow */}
                                  <div className="pl-1.5 border-l-2 border-dashed border-gray-300 ml-1.5 h-6"></div>
                                  
                                  <div className="flex items-center gap-3">
                                     <MapPin className="w-4 h-4 text-eezy-yellow shrink-0" fill="#ffc107" />
                                     <p className="font-bold text-eezy-dark text-base leading-tight uppercase">{trip.to}</p>
                                  </div>
                               </div>
                               <div className="text-right shrink-0 ml-2">
                                  <p className="font-black text-2xl text-eezy-dark">€{trip.price}</p>
                                  <p className="text-xs text-gray-400">per unità</p>
                               </div>
                            </div>
                            
                            <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-2">
                               <div className="flex gap-4 text-xs text-gray-500 font-medium">
                                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {trip.date}</span>
                               </div>
                               <span className="bg-blue-50 text-blue-700 py-1 px-2 rounded text-xs font-bold uppercase">
                                 {trip.spaceAvailable}
                               </span>
                            </div>
                            
                            <div className="mt-4">
                               <Button size="sm" fullWidth className="bg-eezy-dark text-white">
                                  Prenota Ora
                               </Button>
                            </div>
                         </div>
                      ))}
                      {visibleItems < filteredTrips.length && (
                        <Button 
                          onClick={handleLoadMore}
                          variant="ghost" 
                          fullWidth 
                          className="mt-4"
                        >
                          Carica altri
                        </Button>
                      )}
                    </>
                  )}
                </div>

                {/* CALL TO ACTION SECTION - REQUEST LOAD - REDESIGNED WITH ICONS */}
                <div className="bg-emerald-50 border-t border-emerald-100 p-8 md:p-10 text-center relative z-20 overflow-hidden">
                   
                   {/* SCATTERED ASYMMETRICAL DECORATIONS */}
                   
                   {/* 1. Left Side: Wavy Line (Moved higher and rotated) */}
                   <div className="absolute top-8 left-4 md:left-16 w-36 h-12 opacity-30 pointer-events-none hidden md:block transform -rotate-6">
                       <svg className="w-full h-full" viewBox="0 0 150 40">
                           {/* 3 Curves Path */}
                           <path d="M0,20 C15,5 35,5 50,20 S85,35 100,20 S135,5 150,20" fill="none" stroke="#0f4c5c" strokeWidth="2" strokeDasharray="4,4" />
                       </svg>
                   </div>

                   {/* 2. Left Side: Truck (Moved slightly and rotated differently) */}
                   <div className="absolute bottom-16 left-2 md:left-10 opacity-20 pointer-events-none transform -rotate-12 scale-110">
                      <Truck className="w-12 h-12 text-eezy-dark" />
                   </div>

                   {/* 3. Right Side: Package (Moved further inward and rotated) */}
                   <div className="absolute top-12 right-10 md:right-40 opacity-15 pointer-events-none transform rotate-12 scale-75">
                      <Package className="w-14 h-14 text-eezy-dark" />
                   </div>

                   {/* 4. Right Side: Hand Trolley (Moved) */}
                   <div className="absolute bottom-8 right-6 md:right-24 opacity-20 pointer-events-none transform rotate-3">
                      {/* Hand Trolley with Package SVG */}
                      <svg className="w-16 h-16 text-eezy-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 19v-14h4" /> {/* Handle */}
                          <path d="M6 19h12" />    {/* Base */}
                          <circle cx="17" cy="19" r="2" /> {/* Right Wheel */}
                          <circle cx="9" cy="19" r="2" />  {/* Left Wheel */}
                          <path d="M8 9h10v8h-10z" /> {/* Box */}
                          <path d="M8 9l2-2h6l2 2" /> {/* Box lid effect */}
                      </svg>
                   </div>
                   
                   <div className="max-w-3xl mx-auto flex flex-col items-center relative z-10">
                      <h3 className="font-display font-black text-2xl md:text-3xl text-eezy-dark mb-3">
                         Non hai trovato il carico che fa per te?
                      </h3>
                      <p className="text-gray-600 font-medium mb-8 text-lg max-w-2xl mx-auto">
                         Pubblica la tua richiesta nel <span className="text-eezy-dark font-bold">Marketplace dei trasportatori</span> e ricevi preventivi su misura per i viaggi di ritorno.
                      </p>
                      <Button 
                        onClick={() => navigate('/login')} 
                        size="lg"
                        className="bg-eezy-yellow text-eezy-dark hover:bg-yellow-400 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all mx-auto"
                      >
                         Pubblica la tua richiesta
                      </Button>
                   </div>
                </div>

              </div>
            </div>
        </section>
      </div>

      {/* Middle Illustration (UNCHANGED) */}
      <section className="bg-eezy-dark py-16 text-center text-white relative overflow-hidden z-10">
         <div className="container mx-auto px-4 relative z-10">
            <div className="w-24 h-24 mx-auto mb-6 bg-white/10 rounded-3xl flex items-center justify-center border border-white/10 backdrop-blur-md shadow-2xl transform rotate-3 hover:rotate-6 transition-transform">
              <div className="w-12 h-12 text-eezy-yellow">
                 <Truck className="w-full h-full" strokeWidth={1.5} />
              </div>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-black mb-4 tracking-tight">
              {content.middleSection.title} <span className="text-eezy-yellow">{content.middleSection.highlight}</span>
            </h2>
            <p className="text-gray-400 font-medium text-lg max-w-2xl mx-auto">
              {content.middleSection.description}
            </p>
         </div>
         {/* Background pattern */}
         <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      </section>

      {/* Benefits Section (UNCHANGED) */}
      <section className="bg-eezy-yellow py-24 relative overflow-hidden z-10">
        {/* Dashed lines decorations */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
             <path d="M-100,300 C200,500 400,100 600,300 S1200,200 1500,400" stroke="black" strokeWidth="3" fill="none" strokeDasharray="20,20"/>
          </svg>
        </div>

        <div className="container mx-auto px-4">
          <h2 className="font-display font-black text-4xl md:text-5xl text-eezy-dark text-center uppercase mb-20">
            {content.benefits.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-6xl mx-auto">
            
            {/* Benefit 1 */}
            <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white/50 hover:bg-white transition-colors duration-300 group">
              <div className="mb-6 bg-eezy-dark text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Coins className="w-8 h-8" />
              </div>
              <h3 className="font-display font-black text-2xl text-eezy-dark mb-3 uppercase leading-none">
                {content.benefits.card1Title}
              </h3>
              <p className="text-eezy-dark/70 text-sm leading-relaxed font-medium">
                {content.benefits.card1Text}
              </p>
            </div>

             {/* Benefit 2 - Center */}
             <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white/50 hover:bg-white transition-colors duration-300 group md:-mt-8">
               <div className="mb-6 bg-eezy-dark text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                 <ShieldCheck className="w-8 h-8" />
               </div>
               <h3 className="font-display font-black text-2xl text-eezy-dark mb-3 uppercase leading-none">
                {content.benefits.card2Title}
               </h3>
               <p className="text-eezy-dark/70 text-sm leading-relaxed font-medium">
                {content.benefits.card2Text}
               </p>
             </div>

              {/* Benefit 3 */}
            <div className="bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-white/50 hover:bg-white transition-colors duration-300 group">
               <div className="mb-6 bg-eezy-dark text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                 <Leaf className="w-8 h-8" />
               </div>
               <h3 className="font-display font-black text-2xl text-eezy-dark mb-3 uppercase leading-none">
                {content.benefits.card3Title}
               </h3>
               <p className="text-eezy-dark/70 text-sm leading-relaxed font-medium">
                {content.benefits.card3Text}
               </p>
             </div>

          </div>
        </div>
      </section>
    </div>
  );
};