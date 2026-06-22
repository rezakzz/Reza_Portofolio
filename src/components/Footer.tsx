import { useState, useEffect } from 'react';
import { ArrowUp, Clock, Globe } from 'lucide-react';

export default function Footer() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format as 12-hour local clock e.g. "12:30:15 PM" in timezone
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setTime(now.toLocaleTimeString('en-US', options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-[#050506] border-t border-zinc-900 py-16 px-6 md:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
        
        {/* Left Side: Brand & Copyright */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3">
          <div className="flex items-center h-6">
            <span className="font-sans font-extrabold text-white text-base tracking-tight">
              Reza Fahlevi Khuzaini
            </span>
          </div>
          <p className="font-mono text-[10px] text-zinc-500 max-w-xs uppercase tracking-wider leading-relaxed">
            &copy; {new Date().getFullYear()} Reza Fahlevi Khuzaini. Portfolio Front-End Development.
          </p>
        </div>

        {/* Right Side: Scroll control */}
        <div className="flex items-center">
          <button
            onClick={handleScrollToTop}
            className="w-10 h-10 rounded-full border border-zinc-800 hover:border-zinc-600 bg-zinc-950 hover:bg-zinc-900 text-zinc-400 hover:text-white flex items-center justify-center transition-all duration-300 transform active:scale-90 shadow-md group"
            aria-label="Scroll to top"
            id="scrollToTopBtn"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </button>
        </div>

      </div>
    </footer>
  );
}
