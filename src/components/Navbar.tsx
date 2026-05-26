import { Tv, PhoneCall, AlignRight, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  darkMode: boolean;
}

export default function Navbar({ darkMode }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const sections = [
    { id: 'services', label: 'Services' },
    { id: 'tracking', label: 'Track Repair' },
    { id: 'book', label: 'Book Appointment' },
    { id: 'portal', label: 'Client Portal' },
    { id: 'location', label: 'Find Us' },
  ];

  const handleScroll = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors select-none ${
      darkMode
        ? 'bg-slate-950/80 border-slate-900 text-white'
        : 'bg-white/80 border-slate-100 text-slate-900 shadow-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo Header */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm shadow-sm shadow-indigo-500/50"></div>
          <div>
            <span className="font-sans font-black text-sm uppercase tracking-wider block text-indigo-400">VISION CORE REPAIRS</span>
            <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400 block -mt-1 font-semibold">LABORATORIES & TRACKING</span>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {sections.map((sect) => (
            <button
              id={`nav-link-${sect.id}`}
              key={sect.id}
              onClick={() => handleScroll(sect.id)}
              className={`text-xs font-semibold uppercase tracking-wider font-sans transition-colors cursor-pointer ${
                darkMode
                  ? 'text-slate-350 hover:text-white'
                  : 'text-slate-650 hover:text-indigo-600'
              }`}
            >
              {sect.label}
            </button>
          ))}
        </nav>

        {/* Actions panel */}
        <div className="flex items-center gap-3">
          {/* Direct Phone Dial Link */}
          <a
            id="nav-btn-call"
            href="tel:+15551234567"
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              darkMode
                ? 'bg-slate-900 hover:bg-slate-800 text-emerald-400'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" /> Dial Tech Support
          </a>

          {/* Mobile Menu Trigger */}
          <button
            id="nav-btn-mobile-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 block md:hidden rounded-xl border transition-colors ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-white'
                : 'bg-slate-50 border-slate-200 text-slate-850'
            }`}
          >
            {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <AlignRight className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className={`md:hidden p-4 border-t space-y-3 flex flex-col items-stretch absolute left-0 right-0 top-16 transition-all ${
          darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-150 shadow-lg'
        }`}>
          {sections.map((sect) => (
            <button
              id={`nav-mob-link-${sect.id}`}
              key={sect.id}
              onClick={() => handleScroll(sect.id)}
              className={`text-left p-3 rounded-xl text-xs font-semibold uppercase tracking-wider font-sans leading-normal transition-colors ${
                darkMode ? 'hover:bg-slate-900 text-slate-300' : 'hover:bg-slate-50 text-slate-800'
              }`}
            >
              {sect.label}
            </button>
          ))}
          <a
            id="nav-mob-btn-call"
            href="tel:+15551234567"
            className={`p-3 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-2 justify-center transition-all ${
              darkMode ? 'bg-indigo-900/40 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
            }`}
          >
            <PhoneCall className="w-4 h-4" /> Call Workshop Now
          </a>
        </div>
      )}
    </header>
  );
}
