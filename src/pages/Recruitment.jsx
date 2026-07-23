import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Send, Calendar, Users, HelpCircle, FileText, Globe } from 'lucide-react';
import { addItem } from '../lib/store';

export default function Recruitment() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    year: '1st Year',
    domain: 'Software',
    experience: '',
    portfolio: '',
    resumeLink: '',
    sop: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const domains = [
    { name: 'Software', desc: 'Working on ROS 2, computer vision (YOLO, OpenCV), Kalman filters, mapping (SLAM), and path finding algorithms.' },
    { name: 'Mechanical', desc: 'Designing AUV hulls, structural frames, sealings (O-ring simulation), thrusters alignment using SolidWorks and CFD.' },
    { name: 'Electrical', desc: 'Developing custom power distribution boards, leak sensor circuitry, battery management systems, and microcontrollers interfaces.' },
    { name: 'Management', desc: 'Managing corporate outreach, sponsorships, social channels, public events, and administrative tasks.' }
  ];

  const selectionSteps = [
    { step: '1', title: 'Application Screening', desc: 'Evaluation of domain preferences, past projects, portfolio links, and Statement of Purpose.' },
    { step: '2', title: 'Technical Tasks', desc: 'Practical tasks assigned based on domain preference to test coding, designing, or wiring abilities.' },
    { step: '3', title: 'Personal Interview', desc: 'A face-to-face discussion with senior leads and advisors reviewing technical task solutions and team compatibility.' }
  ];

  const timeline = [
    { date: 'July 15, 2026', event: 'Applications Open' },
    { date: 'July 30, 2026', event: 'Submission Deadline' },
    { date: 'Aug 05, 2026', event: 'Shortlists Released' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      // Persist to local store so admins/devs can review submissions in the dashboard.
      addItem('recruitments', { ...formData, submittedAt: new Date().toISOString() }, { username: formData.name || 'applicant', role: 'applicant' });
      setTimeout(() => {
        setSubmitted(true);
        setFormData({
          name: '', email: '', phone: '', department: '',
          year: '1st Year', domain: 'Software',
          experience: '', portfolio: '', resumeLink: '', sop: ''
        });
        setLoading(false);
      }, 700);
    } catch (err) {
      setErrorMsg('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#0c4a6e] via-[#0f172a] to-[#020617] text-white pt-28 pb-20 min-h-screen font-poppins relative selection:bg-blue-500/30 overflow-hidden">
      
      {/* Subtle background caustics */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col mb-16 border-b border-white/10 pb-6">
          <span className="text-zinc-400 font-space text-xs sm:text-sm font-semibold tracking-wider uppercase mb-2">
            Join the Crew
          </span>
          <h1 className="text-4xl md:text-5xl font-black font-outfit text-white tracking-wide uppercase">
            MTS AUV Recruitment Portal
          </h1>
          <p className="text-slate-350 text-sm sm:text-base font-light mt-3 leading-relaxed max-w-xl">
            We are looking for passionate problem solvers, engineers, and creatives eager to push subsea robotic engineering boundaries.
          </p>
        </div>

        {/* Content Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Left Column: Recruitment information Details */}
          <div className="lg:col-span-6 flex flex-col gap-10">
            
            {/* About & Eligibility */}
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold font-outfit uppercase tracking-wider text-white">
                About Recruitment
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed text-justify font-light">
                Recruitment at MTS AUV-ZHCET is a gateway to acquiring practical knowledge. You will participate in high-stakes structural designs, electronic debugging, and autonomous testing.
              </p>
              <div className="bg-zinc-900/30 border border-zinc-900/80 p-4 rounded-xl flex gap-3 mt-2">
                <HelpCircle size={18} className="text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-zinc-550 font-bold font-space uppercase tracking-wider block">Eligibility Bounds</span>
                  <p className="text-zinc-400 text-xs mt-1 leading-normal font-light">Open to all B.Tech / B.E. / Diploma branches of 1st, 2nd, and 3rd year. Prior experience is not mandatory, dedication is.</p>
                </div>
              </div>
            </div>

            {/* Domains List */}
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold font-outfit uppercase tracking-wider text-white">
                Open Domains
              </h2>
              <div className="flex flex-col gap-3">
                {domains.map((dom, idx) => (
                  <div key={idx} className="bg-zinc-900/20 border border-zinc-900 p-4 rounded-xl">
                    <span className="text-xs font-bold font-space text-zinc-350 uppercase tracking-wider block mb-1">
                      {dom.name} Domain
                    </span>
                    <p className="text-zinc-400 text-xs font-light font-outfit leading-relaxed">
                      {dom.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Selection Steps */}
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold font-outfit uppercase tracking-wider text-white">
                Selection Process
              </h2>
              <div className="flex flex-col gap-4 pl-1">
                {selectionSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-3 relative last:before:hidden before:absolute before:left-[11px] before:top-5 before:bottom-[-20px] before:w-[1px] before:bg-zinc-900">
                    <div className="w-6 h-6 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] font-space font-bold text-sky-400 shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-zinc-300 font-space uppercase tracking-wider">{step.title}</span>
                      <p className="text-xs text-zinc-400 mt-1 font-outfit font-light">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline & Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-zinc-900/30 border border-zinc-900 p-5 rounded-2xl">
                <span className="text-xs font-bold font-space text-zinc-550 uppercase tracking-widest block border-b border-zinc-900 pb-2 mb-3">
                  Timeline
                </span>
                <div className="flex flex-col gap-2.5">
                  {timeline.map((t, idx) => (
                    <div key={idx} className="flex justify-between text-xs font-space">
                      <span className="text-zinc-500 font-medium">{t.event}</span>
                      <span className="text-zinc-300 font-bold">{t.date}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-zinc-900/30 border border-zinc-900 p-5 rounded-2xl flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold font-space text-zinc-550 uppercase tracking-widest block border-b border-zinc-900 pb-2 mb-3">
                    Team Benefits
                  </span>
                  <ul className="text-xs text-zinc-400 font-outfit font-light flex flex-col gap-1.5 list-disc pl-4">
                    <li>Hands-on lab gear access</li>
                    <li>Research project opportunities</li>
                    <li>Sponsor network referrals</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Registration Form */}
          <div className="lg:col-span-6 bg-zinc-950/80 border border-zinc-900 p-6 sm:p-8 rounded-2xl shadow-xl backdrop-blur-md">
            
            <div className="border-b border-zinc-900 pb-4 mb-6">
              <h2 className="text-xl font-bold font-outfit uppercase tracking-wider text-white">
                Registration Form
              </h2>
              <span className="text-[10px] text-zinc-550 font-space uppercase mt-0.5 block">Session 2026-27 Application</span>
            </div>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="flex flex-col gap-4 font-outfit text-xs"
                >
                  
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g., Mohd Rayyan"
                      className="bg-black/40 border border-zinc-900 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-sky-500/40 w-full"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="name@email.com"
                        className="bg-black/40 border border-zinc-900 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-sky-500/40 w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 XXXXX XXXXX"
                        className="bg-black/40 border border-zinc-900 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-sky-500/40 w-full"
                      />
                    </div>
                  </div>

                  {/* Department & Year */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Department</label>
                      <input
                        type="text"
                        name="department"
                        required
                        value={formData.department}
                        onChange={handleInputChange}
                        placeholder="e.g., Mechanical Engineering"
                        className="bg-black/40 border border-zinc-900 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-sky-500/40 w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Academic Year</label>
                      <select
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                        className="bg-zinc-950 border border-zinc-900 rounded-lg p-2.5 text-zinc-300 focus:outline-none focus:border-sky-500/40 w-full"
                      >
                        <option>1st Year</option>
                        <option>2nd Year</option>
                        <option>3rd Year</option>
                        <option>4th Year</option>
                      </select>
                    </div>
                  </div>

                  {/* Domain Preference */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Domain Preference</label>
                    <select
                      name="domain"
                      value={formData.domain}
                      onChange={handleInputChange}
                      className="bg-zinc-950 border border-zinc-900 rounded-lg p-2.5 text-zinc-300 focus:outline-none focus:border-sky-500/40 w-full"
                    >
                      <option>Software</option>
                      <option>Mechanical</option>
                      <option>Electrical</option>
                      <option>Management</option>
                    </select>
                  </div>

                  {/* Experience */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Relevant Experience / Skills</label>
                    <textarea
                      name="experience"
                      rows="3"
                      value={formData.experience}
                      onChange={handleInputChange}
                      placeholder="Mention programming languages, SolidWorks, hardware building, or management expertise..."
                      className="bg-black/40 border border-zinc-900 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-sky-500/40 w-full resize-none"
                    ></textarea>
                  </div>

                  {/* Portfolio / GitHub */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Portfolio / GitHub Link</label>
                    <input
                      type="url"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleInputChange}
                      placeholder="https://github.com/your-username"
                      className="bg-black/40 border border-zinc-900 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-sky-500/40 w-full"
                    />
                  </div>

                  {/* Resume Upload / Link */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Resume Link (Google Drive / Dropbox)</label>
                    <input
                      type="url"
                      name="resumeLink"
                      required
                      value={formData.resumeLink}
                      onChange={handleInputChange}
                      placeholder="Ensure sharing permissions are set to public view"
                      className="bg-black/40 border border-zinc-900 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-sky-500/40 w-full"
                    />
                  </div>

                  {/* Statement of Purpose */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold font-space text-zinc-500 uppercase tracking-wider">Statement of Purpose (Why join?)</label>
                    <textarea
                      name="sop"
                      rows="4"
                      required
                      value={formData.sop}
                      onChange={handleInputChange}
                      placeholder="Explain in a few paragraphs your motivations to work in subsea autonomous robotics..."
                      className="bg-black/40 border border-zinc-900 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 focus:outline-none focus:border-sky-500/40 w-full resize-none"
                    ></textarea>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-8 py-3 rounded-full text-xs font-bold bg-sky-500 hover:bg-sky-400 text-white font-space tracking-wider uppercase transition-colors duration-200 flex items-center gap-2"
                    >
                      {loading ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <span>Submit Application</span>
                          <Send size={12} />
                        </>
                      )}
                    </button>
                  </div>

                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 flex flex-col items-center justify-center text-center gap-4 text-zinc-400"
                >
                  <div className="w-12 h-12 rounded-full bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-sky-400 mb-2">
                    <ShieldCheck size={24} />
                  </div>
                  <h3 className="text-xl font-bold font-outfit text-white uppercase tracking-wider">Application Received</h3>
                  <p className="text-xs max-w-sm leading-relaxed font-light font-outfit">
                    Thank you for applying to the MTS AUV Club. Our selection committee will review your submission and contact you via email shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2 rounded-full text-[10px] font-bold font-space bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition-colors uppercase tracking-wider"
                  >
                    Apply Again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>

    </div>
  );
}
