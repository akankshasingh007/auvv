import { useState } from 'react';
import { getMembers } from '../lib/store';
import { useStore } from '../lib/useStore';

// Map a store member record (name, designation, imageUrl, branch, oneLiner)
// into the shape this page renders (name, role, subteam, img).
const mapMember = (m) => ({
  name: m.name,
  role: m.designation || m.role || '',
  subteam: m.branch || m.subteam || 'Team',
  img: m.imageUrl || m.img || 'https://auvzhcet.vercel.app/Team/no.jpg',
});

export default function Leadership() {
  useStore(); // re-render when store hydrates / updates
  const [activeSession, setActiveSession] = useState('2026-27');

  const facultyCouncilor = {
    name: 'Dr. Saleem Anwar Khan',
    role: 'Faculty Councilor',
    dept: 'Department of Mechanical Engineering',
    img: 'https://auvzhcet.vercel.app/teachers/sak.jpeg',
    bio: 'Guiding the MTS AUV-ZHCET club since its inception, fostering engineering innovation and team leadership.'
  };

  const facultyAdvisors = [
    {
      name: 'Dr. Mohd Ayyub Khan',
      role: 'Faculty Advisor',
      dept: 'Department of Electronics Engineering',
      img: 'https://api.amu.ac.in/storage/images/empphoto/10077441-1613549831.jpg',
    },
    {
      name: 'Dr. Azhar Jamil',
      role: 'Faculty Advisor',
      dept: 'Department of Mechanical Engineering',
      img: 'https://api.amu.ac.in/storage/images/empphoto/10059288-1776710946.png',
    },
    {
      name: 'Dr. Abdullah Yousuf Usmani',
      role: 'Faculty Advisor',
      dept: 'Department of Mechanical Engineering',
      img: 'https://api.amu.ac.in/storage/images/empphoto/10068753.jpg',
    },
    {
      name: 'Dr. Muhammad Inamullah',
      role: 'Faculty Advisor',
      dept: 'Department of Computer Engineering',
      img: 'https://api.amu.ac.in/storage/images/empphoto/3004-1747199208.jpg',
    },
    {
      name: 'Dr. Mohammad Sarfaraz',
      role: 'Faculty Advisor',
      dept: 'Department of Electrical Engineering',
      img: 'https://api.amu.ac.in/storage/images/empphoto/10061749-1777364177.jpg',
    },
    {
      name: 'Dr. Tauheed Mian',
      role: 'Faculty Advisor',
      dept: 'Department of Mechanical Engineering',
      img: 'https://api.amu.ac.in/storage/images/empphoto/10080909-1767331462.jpg',
    },
  ];

  const team2026_27 = [
    { name: 'Mohd Ayaan Zafar', role: 'Chairperson (Management Affairs)', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/ayan.jpg' },
    { name: 'Mohd Rayyan Khan', role: 'Chairperson (Technical Affairs)', subteam: 'Technical', img: 'https://auvzhcet.vercel.app/Team/Rayyan.jpg' },
    { name: 'Mohd Bilal', role: 'Vice-Chairperson (Management Affairs)', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Tanishka Bhardwaj', role: 'Vice-Chairperson (Technical Affairs)', subteam: 'Technical', img: 'https://auvzhcet.vercel.app/Team/tanishka.jpg' },
    { name: 'Mohammad Hamza Siddiqui', role: 'Secretary', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Um Kulsoom Shehroz', role: 'Secretary', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Akanksha Singh', role: 'Joint Secretary', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Mohd Kaif Khan', role: 'Joint Secretary', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Mohd Farhan Baig', role: 'Treasurer', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Supreet Chaudhary', role: 'Research & Development Lead', subteam: 'R&D', img: 'https://auvzhcet.vercel.app/Team/supreet.jpg' },
    { name: 'Aiama Sajad', role: 'Deputy R&D Lead', subteam: 'R&D', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Divyanshi Gupta', role: 'Deputy R&D Lead', subteam: 'R&D', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Mohammad Ayan', role: 'Computer Team Lead', subteam: 'Software', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Priyanshi Varshney', role: 'Deputy Computer Lead', subteam: 'Software', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Kandarp Gupta', role: 'Electronics Team Lead', subteam: 'Electronics', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Mohd Anas Aftab', role: 'Deputy Electronics Lead', subteam: 'Electronics', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Mamoon Ataur Rahman', role: 'Mechanical Team Lead', subteam: 'Mechanical', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Adeeb Ur Rehman', role: 'Deputy Mechanical Lead', subteam: 'Mechanical', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Fatima Amir', role: 'Event Lead', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Hania Hayat', role: 'Deputy Event Lead', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Aiysha Anjum', role: 'Sponsorship Lead', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
  ];

  const team2025_26 = [
    { name: 'Eizad Hamdan', role: 'Chairperson (Technical Affairs)', subteam: 'Technical', img: 'https://auvzhcet.vercel.app/Team/Eizad.jpg' },
    { name: 'Hamza Hyeder', role: 'Chairperson (Operational Affairs)', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/Hamza.jpg' },
    { name: 'Sidra Wajeeh', role: 'Vice-Chairperson', subteam: 'Technical', img: 'https://auvzhcet.vercel.app/Team/Sidra.jpg' },
    { name: 'Ammar Bari', role: 'ECE Lead', subteam: 'Electronics', img: 'https://auvzhcet.vercel.app/Team/bari.jpg' },
    { name: 'Harsh Awasthi', role: 'CS Lead', subteam: 'Software', img: 'https://auvzhcet.vercel.app/Team/Harsh.jpg' },
    { name: 'Rayyan Khan', role: 'ECE Lead', subteam: 'Electronics', img: 'https://auvzhcet.vercel.app/Team/Rayyan.jpg' },
    { name: 'Sabih Ahemad Khan', role: 'Mechanical Lead', subteam: 'Mechanical', img: 'https://auvzhcet.vercel.app/Team/sabih.jpg' },
    { name: 'Ayra Riaz Khan', role: 'R&D Lead', subteam: 'R&D', img: 'https://auvzhcet.vercel.app/Team/ayra.jpg' },
    { name: 'Mohd Ayaan Zafar', role: 'Secretary', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/ayan.jpg' },
    { name: 'Asna Fatimah', role: 'PR Coordinator', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/asna.jpg' },
    { name: 'Tabish Shah Mohsin', role: 'Co-CS Lead', subteam: 'Software', img: 'https://auvzhcet.vercel.app/Team/tabish.jpg' },
    { name: 'Supreet Chaudhary', role: 'Co-R&D Lead', subteam: 'R&D', img: 'https://auvzhcet.vercel.app/Team/supreet.jpg' },
    { name: 'Nabiha Irfan', role: 'Joint Secretary', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/nabiha.jpg' },
    { name: 'Tanishka Bharadwaj', role: 'Joint Secretary', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/tanishka.jpg' },
    { name: 'Mohammad Hasan', role: 'Treasurer', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/Hasan.JPG' },
    { name: 'Musab Ahmad Khan', role: 'Treasurer', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/musab.jpg' },
    { name: 'Ahmad Moosa Saad', role: 'Event Lead', subteam: 'Management', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
  ];

  const alumni = [
    { name: 'Mohammad Shariq', role: 'Past Chairperson (2023-24)', subteam: 'Alumni', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Faraz Ahmad', role: 'Past Software Lead (2023-24)', subteam: 'Alumni', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Zaid Khan', role: 'Past Mechanical Lead (2022-23)', subteam: 'Alumni', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Arsalan Yusuf', role: 'MTS Student Representative (2021-22)', subteam: 'Alumni', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
    { name: 'Yusra Fatma', role: 'Past Joint Secretary (2022-23)', subteam: 'Alumni', img: 'https://auvzhcet.vercel.app/Team/no.jpg' },
  ];

  const getActiveTeamList = () => {
    // Prefer live data from the store; fall back to hardcoded lists so the
    // page never looks empty before content is entered via the dashboard.
    const sessionKey =
      activeSession === '2026-27' ? '2026-27' :
      activeSession === '2025-26' ? '2025-26' : 'Alumni';
    const fromStore = getMembers(sessionKey).map(mapMember);
    const fallback =
      activeSession === '2026-27' ? team2026_27 :
      activeSession === '2025-26' ? team2025_26 :
      alumni;
    return [...fallback, ...fromStore];
  };

  return (
    <div className="bg-gradient-to-b from-[#111827] via-[#090d16] to-[#020617] text-gray-100 min-h-screen pt-24 pb-16 px-4 md:px-8 font-poppins selection:bg-blue-500/30">
      
      {/* Title */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <div className="text-zinc-400 text-xs font-semibold tracking-wider font-space uppercase mb-2">
          MTS AUV-ZHCET Club
        </div>
        <h1 className="text-4xl md:text-5xl font-black font-outfit text-white tracking-tight leading-none mb-4 uppercase">
          Meet Our <span className="text-sky-400">Leadership</span>
        </h1>
        <p className="text-zinc-550 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
          The brilliant minds driving the research, engineering, and operational management of our Autonomous Underwater Vehicles.
        </p>
      </div>

      {/* 1. SEPARATE FACULTY SECTION (Top Column) */}
      <div className="max-w-7xl mx-auto mb-20 bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 md:p-10 shadow-2xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          
          {/* Faculty Councilor */}
          <div className="w-full lg:w-1/3 flex flex-col items-center border-b lg:border-b-0 lg:border-r border-zinc-900 pb-8 lg:pb-0 lg:pr-8">
            <h2 className="text-center text-zinc-400 font-poppins tracking-[3px] text-base md:text-lg font-semibold border-b border-zinc-800 pb-2 mb-8 uppercase">
              Faculty Councilor
            </h2>
            <div className="flex flex-col items-center text-center max-w-[240px]">
              <div className="overflow-hidden rounded-2xl border border-zinc-800 shadow-lg aspect-square w-48 mb-4 hover:border-zinc-700 transition-all duration-300">
                <img
                  alt={facultyCouncilor.name}
                  className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500 ease-out"
                  src={facultyCouncilor.img}
                />
              </div>
              <h3 className="font-bold text-white text-base md:text-lg leading-snug">{facultyCouncilor.name}</h3>
              <p className="text-zinc-450 text-xs font-semibold mt-1 font-apple uppercase tracking-wider">{facultyCouncilor.role}</p>
              <p className="text-zinc-500 text-[10px] mt-1 font-apple leading-tight">{facultyCouncilor.dept}</p>
              <p className="text-zinc-400 text-xs mt-3 leading-relaxed italic font-apple border-t border-zinc-900 pt-3">
                "{facultyCouncilor.bio}"
              </p>
            </div>
          </div>

          {/* Faculty Advisors */}
          <div className="w-full lg:w-2/3 flex flex-col items-center">
            <h2 className="text-center text-zinc-400 font-poppins tracking-[3px] text-base md:text-lg font-semibold border-b border-zinc-800 pb-2 mb-8 uppercase">
              Faculty Advisors
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 w-full">
              {facultyAdvisors.map((adv, idx) => (
                <div key={idx} className="flex flex-col items-center text-center">
                  <div className="overflow-hidden rounded-xl border border-zinc-850 shadow-md aspect-square w-28 sm:w-32 mb-3 hover:border-zinc-700 transition-all duration-300">
                    <img
                      alt={adv.name}
                      className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                      src={adv.img}
                    />
                  </div>
                  <h4 className="font-bold text-zinc-200 text-xs sm:text-sm leading-snug">{adv.name}</h4>
                  <p className="text-zinc-500 text-[10px] mt-0.5 font-apple leading-tight">{adv.dept}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* 2. STUDENT LEADS SECTION & DROPDOWN SWITCHER */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-zinc-900 pb-6 mb-10 gap-6">
          <h2 className="text-2xl font-bold font-poppins text-white flex items-center gap-2">
            Student Team
            <span className="text-blue-400 text-sm font-mono bg-blue-950 px-2.5 py-0.5 rounded border border-blue-900/60">
              {activeSession}
            </span>
          </h2>

          {/* Session Switcher Tabs */}
          <div className="flex bg-zinc-950 p-1.5 rounded-full border border-zinc-900">
            {[
              { id: '2026-27', label: 'Session 26-27' },
              { id: '2025-26', label: 'Session 25-26' },
              { id: 'Alumni', label: 'Alumni' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSession(tab.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                  activeSession === tab.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3. 3D FLIP CARD GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-center">
          {getActiveTeamList().map((stud, idx) => (
            <div key={idx} className="flip-card w-full aspect-[0.72] max-w-[210px] mx-auto">
              <div className="flip-card-inner w-full h-full">
                
                {/* CARD FRONT */}
                <div className="flip-card-front bg-zinc-950 border border-zinc-900 flex flex-col items-center justify-between p-4 shadow-lg">
                  <div className="w-full aspect-square overflow-hidden rounded-xl bg-zinc-900/30 border border-zinc-900 mb-3">
                    <img
                      alt={stud.name}
                      src={stud.img}
                      className="object-cover w-full h-full filter brightness-95"
                    />
                  </div>
                  <div className="text-center w-full flex-grow flex flex-col justify-end">
                    <h3 className="font-bold text-zinc-100 text-xs sm:text-sm font-poppins leading-tight tracking-wide line-clamp-2">
                      {stud.name}
                    </h3>
                    <p className="text-zinc-500 text-[10px] font-medium font-apple tracking-wide uppercase mt-1">
                      {stud.subteam}
                    </p>
                  </div>
                </div>

                {/* CARD BACK */}
                <div className="flip-card-back bg-zinc-900 border border-blue-900/60 shadow-[0_0_15px_rgba(59,130,246,0.1)] flex flex-col items-center justify-between p-4 text-center">
                  <div className="w-full">
                    <div className="text-[9px] font-mono tracking-widest text-blue-400 uppercase font-semibold border-b border-zinc-800 pb-1.5 mb-3">
                      {stud.subteam} Team
                    </div>
                    <h3 className="font-bold text-white text-sm sm:text-base leading-snug">{stud.name}</h3>
                    <p className="text-zinc-400 text-xs mt-2 font-apple leading-snug">
                      {stud.role}
                    </p>
                  </div>

                  {/* Social Profile Placeholders */}
                  <div className="flex gap-3 justify-center border-t border-zinc-800 pt-3 w-full">
                    <a href="https://github.com/auvzhcet" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                      <svg width="15" height="15" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                      </svg>
                    </a>
                    <a href="https://www.linkedin.com/company/auv-zhcet/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                      <svg width="15" height="15" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm10.934 8.212V9.97c0-1.758-.938-2.576-2.19-2.576-1.026 0-1.48.566-1.737.962V6.169H8.384c.03.677 0 7.225 0 7.225h2.4v-4.03c0-.215.015-.43.078-.584.17-.43.56-.875 1.222-.875.863 0 1.208.658 1.208 1.623v3.866h2.4z"/>
                      </svg>
                    </a>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
