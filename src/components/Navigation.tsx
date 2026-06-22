import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      
      const sections = ['home', 'work'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Project', href: '#work', id: 'work' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href) as HTMLElement | null;
    if (target) {
      const header = document.getElementById('nav-header') as HTMLElement | null;
      const headerHeight = header?.offsetHeight ?? 72;

      // Project section has top padding. This offset makes the Projects title
      // land neatly below the fixed navbar instead of stopping too high/low.
      const projectContentOffset = href === '#work' ? 72 : 0;
      const offsetTop = target.offsetTop + projectContentOffset - headerHeight;

      window.scrollTo({
        top: Math.max(offsetTop, 0),
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'py-4 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-white/5' 
        : 'py-6 bg-transparent'
    }`} id="nav-header">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#home" className="group flex items-center" onClick={(e) => handleScrollTo(e, '#home')}>
          <span className="font-sans font-extrabold text-lg md:text-xl tracking-tight text-white group-hover:text-amber-400 transition-colors duration-300">
            Reza Fahlevi Khuzaini
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className={`font-sans text-sm tracking-wide transition-all relative py-1 ${
                activeSection === item.id 
                  ? 'text-white font-medium' 
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.span 
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-400"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>

        {/* Call To Action removed */}

        {/* Mobile Navigation Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-300 hover:text-white p-1"
          aria-label="Toggle Menu"
          id="mobile-menu-toggle"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer (Fully animated and optimized) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden w-full bg-[#0E0E10] border-b border-zinc-800 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {menuItems.map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className={`font-sans py-2 text-base ${
                    activeSection === item.id 
                      ? 'text-white font-medium pl-2 border-l-2 border-amber-400' 
                      : 'text-zinc-400'
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
              {/* Hire Me CTA removed */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
