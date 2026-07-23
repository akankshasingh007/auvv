import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Anchor, Cpu, Navigation, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCollection } from '../lib/store';
import { useStore } from '../lib/useStore';

const DepthGauge = () => {
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      setScrollPercent(window.scrollY / docHeight);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const depthMarkers = [0, 100, 300, 500, 1000, 1500, 2000, 2500, 3000];
  const currentDepth = Math.round(scrollPercent * 3000);

  return (
    <div className="hidden xl:flex fixed left-8 top-[20vh] h-[60vh] w-16 z-50 flex-col items-center justify-between text-zinc-500 font-space text-[9px] pointer-events-none select-none border-l border-zinc-800/30 pl-4">
      <div className="relative h-full w-full flex flex-col justify-between">
        <div 
          className="absolute left-[-17px] w-3 h-[1.5px] bg-sky-500 transition-all duration-75 shadow-[0_0_8px_#0ea5e9]"
          style={{ top: `${scrollPercent * 100}%` }}
        />
        {depthMarkers.map((marker, idx) => {
          const active = Math.abs(currentDepth - marker) < 180;
          return (
            <div key={idx} className="flex items-center gap-2">
              <span className={`h-[1px] w-1.5 bg-zinc-800/40 ${active ? 'bg-sky-500 w-3' : ''}`} />
              <span className={`transition-colors duration-300 ${active ? 'text-sky-400 font-bold' : 'text-zinc-500'}`}>
                {marker} m
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function Home() {
  useStore();
  const [activeFleetIndex, setActiveFleetIndex] = useState(4); // Default to SEA 5.0
  const [activeTab, setActiveTab] = useState('specs'); // specs, subsystems, mission
  const [subsystemTab, setSubsystemTab] = useState('mech');
  const [currentSlide, setCurrentSlide] = useState(0);

  const fallbackFleet = [
    {
      name: 'SEA 1.0',
      tagline: 'Foundation AUV Platform',
      img: 'https://auvzhcet.vercel.app/auvs/sea1.0.png',
      desc: 'Our first prototype, built to validate basic sealing mechanisms, rotary thruster vectoring, and manual navigation overrides.',
      specs: { thrusters: '3 Thrusters', dof: '4 (Rotary Mounts)', depth: '25 meters', speed: '1 knot', endurance: '40 mins', weight: '15 kg' },
      mission: 'Validated subsea waterproofing seals and basic motor telemetry controls in pool depth test environments.',
      subsystems: {
        mech: 'Rotary thrusters mount provides vectoring thrust via servo motors. First prototype of the safina series.',
        elec: 'Simple power switch system, ESC controllers, and tethered data line.',
        soft: 'Basic motor controls and manual heading override stacks.',
      }
    },
    {
      name: 'SEA 2.0',
      tagline: 'Hydrodynamic Prototype',
      img: 'https://auvzhcet.vercel.app/auvs/sea2.0.png',
      desc: 'Designed with improved hulls to optimize underwater stability. Achieved heading and depth hold via tuned PID controllers.',
      specs: { thrusters: '4 Thrusters', dof: '4 DoF', depth: '25 meters', speed: '1.2 knots', endurance: '50 mins', weight: '18 kg' },
      mission: 'Conducted automated heading hold drills and depth profile sweeps utilizing a closed-loop PID controller.',
      subsystems: {
        mech: 'Constructed using PVC and acrylic tubes. Dual-compartment frame separates battery and electronics.',
        elec: 'Basic battery management system with analog voltage sensors and tethered control option.',
        soft: 'Proportional-Integral-Derivative (PID) controller tuning for basic depth and heading hold.',
      }
    },
    {
      name: 'SEA 3.0',
      tagline: 'Stereo Vision Explorer',
      img: 'https://auvzhcet.vercel.app/auvs/sea3.0.png',
      desc: 'Incorporated forward-facing stereo cameras to perform visual targeting, line tracing, and autonomous gate navigation.',
      specs: { thrusters: '4 Thrusters', dof: '4 DoF', depth: '50 meters', speed: '2 knots', endurance: '90 mins', weight: '24 kg' },
      mission: 'Successfully navigated obstacle gates and completed underwater marker trace tasks autonomously.',
      subsystems: {
        mech: 'Lightweight structure optimized for academic pool tests. Incorporates external modular payloads.',
        elec: 'Utilizes Raspberry Pi 4 for primary navigation computing and Pixhawk for flight control stabilization.',
        soft: 'Features basic color thresholding vision pipelines to trace lines and navigate through gates.',
      }
    },
    {
      name: 'SEA 4.0',
      tagline: 'High-Endurance Acoustic Surveyor',
      img: 'https://auvzhcet.vercel.app/auvs/sea4.0.jpg',
      desc: 'Configured with 6 vectored thrusters to allow lateral strafing. Features a 3-hydrophone array for underwater acoustic localization.',
      specs: { thrusters: '6 Vectored', dof: '6 DoF', depth: '50 meters', speed: '2 knots', endurance: '60 mins', weight: '28 kg' },
      mission: 'Executed deep acoustic sweeps and localized underwater sound beacons using hydrophone arrays.',
      subsystems: {
        mech: 'Vectored thruster configuration allows lateral translation without pitching. Single hull structure with machined end-caps and double O-ring sealings for reliable waterproofing.',
        elec: 'Features an Arduino/Raspberry Pi communications bridge, custom ESC control boards, and leak detection sensor arrays.',
        soft: 'Implements acoustic source localization algorithm using a 3-hydrophone array to navigate toward underwater pingers.',
      }
    },
    {
      name: 'SEA 5.0',
      tagline: 'Flagship Autonomous Vehicle',
      img: 'https://auvzhcet.vercel.app/auvs/sea5.0.png',
      desc: 'Our latest monohull vehicle under development. Houses the Nvidia Jetson processing stack, RealSense depth camera, and high-thrust vector motors.',
      specs: { thrusters: '6 T200', dof: '6 (Full DoF)', depth: '100 meters', speed: '4 knots', endurance: '60 mins', weight: '32 kg' },
      mission: 'Flagship marine challenge platform for high-precision autonomous navigation and Real-time YOLO target locking.',
      subsystems: {
        mech: 'Features a modular double hull layout crafted from carbon fiber and high-strength acrylic. Anodized aluminum framework ensures drag reduction and optimal balancing of center of gravity and buoyancy.',
        elec: 'Equipped with custom power distribution boards, lithium-polymer batteries, and Nvidia Jetson Xavier AGX. Sensory inputs include a DVL, IMU, pressure sensor, and front-bottom camera interfaces.',
        soft: 'Runs ROS 2 (Robot Operating System) on Linux. Implements deep-learning based YOLO object detection for underwater target acquisition and Extended Kalman Filter (EKF) for state estimation.',
      }
    },
  ];

  const storeFleet = getCollection('vehicles').map((v) => ({
    name: v.name || 'Unnamed',
    tagline: v.tagline || '',
    img: v.img || v.imageUrl || '',
    desc: v.desc || v.description || '',
    specs: v.specs && typeof v.specs === 'object' ? v.specs : {
      thrusters: v.thrusters || '', dof: v.dof || '', depth: v.depth || '',
      speed: v.speed || '', endurance: v.endurance || '', weight: v.weight || '',
    },
    mission: v.mission || '',
    subsystems: v.subsystems && typeof v.subsystems === 'object' ? v.subsystems : {
      mech: v.mech || '', elec: v.elec || '', soft: v.soft || '',
    },
  }));
  const fleet = [...fallbackFleet, ...storeFleet];

  // Wisdom Slides (Advisory Board)
  const wisdomSlides = [
    {
      name: 'Prof. Naima Khatoon',
      role: 'Vice Chancellor',
      img: 'https://auvzhcet.vercel.app/teachers/nk.jpg',
      text: 'It is quite inspiring to watch and witness the potential of the students of AUV-ZHCET Club unfold at various stages day by day. The students relentlessly put forward their best efforts in various activities and competitions. They have grown tremendously and have brought laurels and accolades to AMU both nationally and internationally.',
    },
    {
      name: 'Prof. Mirza Salim Beg',
      role: 'Dean, Faculty of Engineering & Technology',
      img: 'https://auvzhcet.vercel.app/teachers/msb.jpg',
      text: 'The MTS AUV-ZHCET is a student club that works on autonomous and remotely operated vehicles. They have participated in several international and national events, including being among the top 25% performers in the Singapore AUV Challenge 2022. I wish every member of the club success and a bright future.',
    },
    {
      name: 'Prof. M. M. Sufyan Beg',
      role: 'Former Principal, ZHCET',
      img: 'https://auvzhcet.vercel.app/teachers/sb.jpg',
      text: 'MTS AUV-ZHCET embrace the sharing of knowledge by hosting insightful workshops on the workings of ROVs, and undertaking classes in machine learning, Arduino, raspberry pi, and sensors. I congratulate the team for putting up sincere efforts.',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % wisdomSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // News Accordion State
  const [openAccordion, setOpenAccordion] = useState('recruitment');
  const newsItems = [
    {
      id: 'recruitment',
      title: 'Recruiting Soon!',
      content: 'We will be recruiting soon for the next session. Keep checking our channels for application timeline updates.',
    },
    {
      id: 'projects',
      title: 'Open Projects',
      content: 'We have active openings for undergraduate researchers in machine learning, computer vision, and CFD modeling.',
    },
  ];

  const currentVehicle = fleet[activeFleetIndex];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f9ff] via-[#bae6fd] via-[#0284c7] via-[#0c4a6e] via-[#0f172a] via-[#111827] to-[#020617] text-zinc-900 relative transition-all duration-350 overflow-hidden">
      
      {/* Fixed Submarine Depth Gauge (renders ONLY on Home page) */}
      <DepthGauge />

      {/* Gentle bioluminescent particles background overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[20%] w-1.5 h-1.5 bg-sky-400/20 rounded-full blur-[1px] animate-[pulse_4s_ease-in-out_infinite]" />
        <div className="absolute top-[40%] right-[15%] w-1.5 h-1.5 bg-sky-300/10 rounded-full blur-[1px] animate-[pulse_6s_ease-in-out_infinite_1s]" />
        <div className="absolute bottom-[30%] left-[10%] w-2 h-2 bg-sky-400/20 rounded-full blur-[1px] animate-[pulse_5s_ease-in-out_infinite_2s]" />
        <div className="absolute bottom-[10%] right-[30%] w-1 h-1 bg-sky-300/30 rounded-full blur-[0.5px] animate-[pulse_4s_ease-in-out_infinite_3s]" />
      </div>

      {/* 1. HERO SECTION (Sunlight Zone - Soft Ocean Blue) */}
      <section className="min-h-[85vh] w-full flex items-center justify-center relative overflow-hidden px-6 pt-20">
        <div className="max-w-4xl text-center flex flex-col gap-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex flex-col gap-4"
          >
            <span className="text-zinc-500 font-space text-xs font-semibold tracking-wider uppercase block">
              Autonomous Systems & Exploration
            </span>
            <h1 className="text-6xl sm:text-8xl font-black font-outfit text-zinc-900 tracking-tight leading-none uppercase">
              MTS AUV Club
            </h1>
            <p className="text-zinc-650 text-sm sm:text-base font-light max-w-xl mx-auto leading-relaxed mt-2">
              Designing, building, and deploying advanced autonomous underwater vehicles at Aligarh Muslim University.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION (Sunlight to Twilight Transition) */}
      <section className="py-32 px-6 max-w-6xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          <div className="lg:col-span-7 flex flex-col gap-6 text-zinc-800">
            <div>
              <span className="text-zinc-500 text-xs font-semibold tracking-wider font-space uppercase">
                Introduction
              </span>
              <h2 className="text-4xl sm:text-5xl font-black font-outfit text-zinc-900 uppercase tracking-tight mt-1">
                A Legacy of Underwater Exploration
              </h2>
            </div>
            
            <p className="text-zinc-700 text-sm leading-relaxed text-justify font-light">
              MTS AUV-ZHCET is a student research club established under the Marine Technology Society. We consist of software developers, electrical designers, and mechanical designers building custom subsea systems.
            </p>

            <div className="flex flex-col gap-4 border-l-2 border-sky-500 pl-5 py-0.5 mt-2">
              <div>
                <span className="text-zinc-900 font-bold font-space text-xs tracking-wider uppercase block">Research Organization:</span>
                <p className="text-zinc-650 mt-1 font-light text-xs sm:text-sm">We construct pressure vessels, leak sensor circuits, and real-time vision pipelines.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/70 border border-white/40 p-8 rounded-2xl shadow-sm backdrop-blur-md flex flex-col gap-6">
            <h3 className="text-zinc-800 font-bold font-space text-xs uppercase tracking-wider border-b border-zinc-200 pb-2">
              Club Milestones
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-sky-600 font-outfit">30+</span>
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider font-space mt-1">Active Members</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-sky-600 font-outfit">5+</span>
                <span className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider font-space mt-1">Vehicles Created</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. VEHICLES SECTION (Cinematic presentation panels - Deep Ocean Navy) */}
      <section className="py-32 border-t border-white/5 relative z-10 text-white bg-black/10">
        
        <div className="max-w-6xl mx-auto px-6 mb-16">
          <span className="text-zinc-400 font-space text-xs font-semibold tracking-wider uppercase block mb-1">
            Engineering Fleet
          </span>
          <h2 className="font-black font-outfit text-4xl sm:text-5xl uppercase tracking-wider">
            Vehicle Showcases
          </h2>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left list selector (Elegant neutral colors with solid contrast) */}
          <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 scrollbar-none">
            {fleet.map((item, index) => {
              const active = activeFleetIndex === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveFleetIndex(index)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 font-space uppercase tracking-wider shrink-0 min-w-[180px] lg:min-w-0 ${
                    active
                      ? 'bg-white/10 border-white/20 text-white font-semibold shadow-sm'
                      : 'bg-zinc-950/20 border-zinc-900/60 text-zinc-400 hover:bg-zinc-950/40 hover:text-white'
                  }`}
                >
                  <span className="text-xs font-bold">{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active vehicle cinematic panel */}
          <div className="lg:col-span-9 bg-zinc-950/80 border border-zinc-900/80 p-8 rounded-2xl shadow-xl backdrop-blur-md relative overflow-hidden min-h-[500px] flex flex-col justify-between">
            
            {/* Visual element backdrop: slow propeller rotation animation */}
            <div className="absolute right-[5%] top-[10%] w-24 h-24 border border-zinc-800/20 rounded-full flex items-center justify-center opacity-30">
              <div 
                className="w-1.5 h-16 bg-white/30 rounded-full animate-[spin_3s_linear_infinite]"
                style={{ animationDuration: `${activeFleetIndex === 4 ? '1s' : '4s'}` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center flex-grow">
              
              {/* Cinematic Float Animation AUV Visual */}
              <div className="md:col-span-5 flex flex-col items-center justify-center relative min-h-[250px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFleetIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="w-full flex justify-center relative"
                  >
                    {/* Slow floating translation */}
                    <div className="animate-[bounce_6s_ease-in-out_infinite]">
                      <img
                        src={currentVehicle.img}
                        alt={currentVehicle.name}
                        className="max-h-[240px] object-contain filter drop-shadow-[0_15px_30px_rgba(255,255,255,0.08)]"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Panel Details & Tabs */}
              <div className="md:col-span-7 flex flex-col justify-between h-full">
                <div>
                  <div className="flex justify-between items-baseline border-b border-zinc-900 pb-3 mb-4">
                    <div>
                      <span className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-widest block">
                        {currentVehicle.tagline}
                      </span>
                      <h3 className="text-3xl font-extrabold font-outfit uppercase tracking-wide text-white">
                        {currentVehicle.name}
                      </h3>
                    </div>
                  </div>

                  {/* Panel navigation menu tabs */}
                  <div className="flex gap-4 border-b border-zinc-900 pb-px mb-4 font-space text-xs uppercase tracking-wider">
                    {[
                      { id: 'specs', name: 'Specs' },
                      { id: 'subsystems', name: 'Subsystems' },
                      { id: 'mission', name: 'Mission Info' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`pb-2 transition-colors border-b-2 font-bold ${
                          activeTab === tab.id ? 'border-white text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        {tab.name}
                      </button>
                    ))}
                  </div>

                  {/* Tab contents (Premium technical spec panel styling) */}
                  <div className="min-h-[140px] text-xs sm:text-sm text-zinc-400 font-outfit font-light leading-relaxed">
                    {activeTab === 'specs' && (
                      <div className="grid grid-cols-2 gap-4 bg-zinc-900/10 p-4 rounded-xl border border-zinc-900">
                        {Object.entries(currentVehicle.specs).map(([key, val]) => (
                          <div key={key} className="flex flex-col border-b border-zinc-900/40 pb-1.5 last:border-0">
                            <span className="text-zinc-550 font-space text-[9px] uppercase font-bold tracking-wider">{key}</span>
                            <span className="text-zinc-200 mt-0.5 font-medium">{val}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'mission' && (
                      <p className="border-l border-zinc-500 pl-4 py-0.5 italic">{currentVehicle.mission}</p>
                    )}

                    {activeTab === 'subsystems' && (
                      <div className="flex flex-col gap-4">
                        <div className="flex gap-2">
                          {['mech', 'elec', 'soft'].map((sub) => (
                            <button
                              key={sub}
                              onClick={() => setSubsystemTab(sub)}
                              className={`px-3 py-1 rounded text-[10px] font-space font-bold border transition-colors uppercase ${
                                subsystemTab === sub
                                  ? 'bg-white/10 border-white/20 text-white'
                                  : 'bg-transparent border-zinc-800 text-zinc-500 hover:text-zinc-350'
                              }`}
                            >
                              {sub}
                            </button>
                          ))}
                        </div>
                        <p className="bg-black/10 border border-zinc-900/60 p-3.5 rounded-lg">
                          {currentVehicle.subsystems[subsystemTab]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 4. ADVISORY BOARD (Slow Auto-Sliding Carousel) */}
      <section className="py-28 relative z-10 border-t border-white/5 bg-[#0a0f1d]/30 text-white">
        <h1 className="text-center font-bold font-outfit text-3xl uppercase tracking-wider">
          Advisory Board
        </h1>

        <div className="relative w-full max-w-4xl mx-auto px-4 min-h-[300px] flex items-center justify-center mt-12">
          {wisdomSlides.map((slide, idx) => (
            <div
              key={idx}
              className={`transition-all duration-[800ms] absolute left-4 right-4 ${
                idx === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 pointer-events-none'
              }`}
            >
              <div className="rounded-2xl border border-zinc-850 p-8 flex flex-col items-center justify-center bg-zinc-950/60 max-w-xl mx-auto shadow-lg">
                <img
                  alt={slide.name}
                  className="rounded-full border border-zinc-800 object-cover w-16 h-16 mb-4 grayscale"
                  src={slide.img}
                />
                <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed italic text-center">
                  "{slide.text}"
                </p>
                <div className="mt-4 text-center font-space">
                  <span className="text-sm font-bold uppercase block text-white">{slide.name}</span>
                  <span className="text-[10px] text-zinc-400 font-semibold uppercase mt-0.5 tracking-wider block">
                    {slide.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LATEST NEWS ACCORDION */}
      <section className="py-28 px-6 max-w-3xl mx-auto relative z-10 border-t border-white/5 text-white">
        <h1 className="text-center font-bold font-outfit text-3xl uppercase tracking-wider mb-10">
          Latest News
        </h1>

        <div className="border border-zinc-900/80 rounded-xl overflow-hidden bg-zinc-950/40">
          {newsItems.map((item, idx) => {
            const isOpen = openAccordion === item.id;
            return (
              <div key={idx} className="border-b border-zinc-900 last:border-0">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between p-5 text-left text-zinc-350 hover:text-white font-space font-bold text-sm uppercase tracking-wider"
                >
                  <span>{item.title}</span>
                  <ChevronRight size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-90 text-sky-400' : ''}`} />
                </button>
                <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-40 border-t border-zinc-900/60' : 'max-h-0'}`}>
                  <p className="p-5 text-xs sm:text-sm text-zinc-400 font-light font-outfit bg-black/10">
                    {item.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Career / Recruitment CTA */}
        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="text-zinc-400 text-xs sm:text-sm font-light font-outfit">
            Want to build the future of marine robotics? We are recruiting.
          </p>
          <Link
            to="/recruitment"
            className="px-6 py-3 rounded-full text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-white font-space uppercase tracking-wider transition-colors duration-200"
          >
            Apply Now
          </Link>
        </div>
      </section>

    </div>
  );
}
