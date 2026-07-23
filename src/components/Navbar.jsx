import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, LogIn, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Leadership', path: '/leadership' },
    { name: 'Project', path: '/projects' },
    { name: 'Event', path: '/events' },
    { name: 'Benefactors', path: '/benefactors' },
    { name: 'Tech', path: '/tech' },
    { name: 'Recruitment', path: '/recruitment' },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className={`z-[9999] fixed w-full top-0 transition-all duration-300 ${
      scrolled 
        ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900/60 shadow-lg' 
        : 'bg-black/40 backdrop-blur-sm border-b border-white/5'
    }`}>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex justify-center items-center font-poppins font-light text-[0.9vw] pb-[12px] pt-[15px]">
        <Link to="/" className="text-white">
          <img
            alt="logo"
            width="20"
            height="20"
            className="hover:scale-105 duration-300 grayscale"
            src="https://auvzhcet.vercel.app/auv1.png"
          />
        </Link>
        {navLinks.map((link, idx) => (
          <Link
            key={idx}
            to={link.path}
            className={`ml-[4vw] flex items-center font-apple hover:text-white hover:scale-105 duration-300 ease-in ${
              isActive(link.path) ? 'text-sky-400 font-normal' : 'text-[#ffffffcc]'
            }`}
          >
            {link.name}
          </Link>
        ))}
        <a
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#ffffffcc] ml-[4vw] flex items-center font-apple hover:text-white hover:scale-105 duration-300 ease-in"
          href="https://amurov.co.in/"
        >
          AMU ROVc
        </a>
        <Link
          to="/announcements"
          aria-label="Announcements"
          className={`ml-[4vw] flex items-center hover:scale-110 duration-300 ease-in ${
            isActive('/announcements') ? 'text-sky-400' : 'text-[#ffffffcc] hover:text-white'
          }`}
        >
          <Bell size={18} className="animate-pulse" />
        </Link>
        {user ? (
          <div className="ml-[4vw] flex items-center gap-3">
            <Link
              to={user.role === 'developer' ? '/dev/dashboard' : '/admin/dashboard'}
              aria-label="Dashboard"
              className="text-[#ffffffcc] hover:text-sky-400 hover:scale-110 duration-300"
            >
              <LayoutDashboard size={18} />
            </Link>
            <button
              onClick={logout}
              aria-label="Log out"
              className="text-[#ffffffcc] hover:text-sky-400 hover:scale-110 duration-300"
            >
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            aria-label="Log in"
            className={`ml-[4vw] flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all duration-300 ${
              isActive('/login')
                ? 'bg-sky-500/20 border-sky-400 text-sky-300'
                : 'border-white/20 text-white hover:bg-white/10 hover:border-white/40'
            }`}
          >
            <LogIn size={14} />
            <span className="text-[0.8vw]">Login</span>
          </Link>
        )}
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex flex-col">
        <div className="flex flex-row justify-between px-[20px] py-[15px] items-center">
          <div>
            <Link to="/">
              <img
                alt="logo"
                width="25"
                height="25"
                src="https://auvzhcet.vercel.app/auv1.png"
                className="grayscale"
              />
            </Link>
          </div>
          <div className="pr-[10px] cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
            <div className={`bar bar1 ${isOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></div>
            <div className={`bar bar2 ${isOpen ? 'opacity-0' : ''}`}></div>
            <div className={`bar bar3 ${isOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></div>
          </div>
        </div>

        {/* Dropdown Menu */}
        <div
          className={`${
            isOpen ? 'flex' : 'hidden'
          } p-[10px] bg-zinc-950 border-t border-zinc-900 rounded-b-[30px] font-apple w-full font-normal text-white h-[280px] flex-wrap pb-[30px] pt-[10px] transition-all duration-300 ease-in-out`}
        >
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`mt-[16px] w-[50%] text-center text-[17px] transition-colors ${
                isActive(link.path) ? 'text-sky-400' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <div>{link.name}</div>
            </Link>
          ))}
          <Link
            to="/announcements"
            onClick={() => setIsOpen(false)}
            className={`mt-[16px] w-[50%] flex justify-center items-center gap-2 text-[17px] transition-colors ${
              isActive('/announcements') ? 'text-sky-400' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Bell size={18} /> Alerts
          </Link>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://amurov.co.in/"
            onClick={() => setIsOpen(false)}
            className="text-zinc-400 hover:text-white mt-[16px] w-[50%] text-center text-[17px] transition-colors"
          >
            <div>AMU ROVc</div>
          </a>
          {user ? (
            <button
              onClick={() => { setIsOpen(false); logout(); }}
              className="text-zinc-400 hover:text-white mt-[16px] w-[50%] flex justify-center items-center gap-2 text-[17px]"
            >
              <LogOut size={18} /> Logout
            </button>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="text-sky-400 mt-[16px] w-[50%] flex justify-center items-center gap-2 text-[17px]"
            >
              <LogIn size={18} /> Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
