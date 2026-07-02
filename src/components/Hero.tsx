import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Code2, Orbit, MessageSquare, Mail, GitBranch, Linkedin, Instagram } from 'lucide-react';

export default function Hero() {
  const handleScrollToWork = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#work');
    if (target) {
      window.scrollTo({
        top: (target as HTMLElement).offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      window.scrollTo({
        top: (target as HTMLElement).offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  const contacts = [
    {
      title: 'WhatsApp',
      value: '+62 812 2105 2891',
      href: 'https://wa.me/6281221052891',
      icon: <MessageSquare className="w-4 h-4" />
    },
    {
      title: 'Email',
      value: 'rezafkz2006@gmail.com',
      href: 'mailto:rezafkz2006@gmail.com',
      icon: <Mail className="w-4 h-4" />
    },
    {
      title: 'GitHub',
      value: 'github.com/rezafkz',
      href: 'https://github.com/rezakzz',
      icon: <GitBranch className="w-4 h-4" />
    },
    {
      title: 'LinkedIn',
      value: 'Reza Fahlevi kz',
      href: 'https://www.linkedin.com/in/rezafkz',
      icon: <Linkedin className="w-4 h-4" />
    },
    {
      title: 'Instagram',
      value: '@rezafkz',
      href: 'https://www.instagram.com/rezafkz/',
      icon: <Instagram className="w-4 h-4" />
    }
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 md:py-0 overflow-hidden" id="home">
      {/* Decorative ambient background glows */}
      <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-amber-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-96 h-96 bg-zinc-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-6rem)]">

          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Display Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-sans text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.08] mt-12"
              id="hero-title"
            >
<<<<<<< HEAD
              Hi, Saya <span className="text-yellow-300 font-medium font-mono border-b border-zinc-800 pb-1">Reza Fahlevi Khuzaini</span>, 
=======
              Hi, Saya <span className="text-blue-300 font-medium font-mono border-b border-zinc-800 pb-1">Reza Fahlevi Khuziani</span>, 
>>>>>>> feature/gold-text
            </motion.h1>

            {/* Narrative / Context */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-base md:text-lg text-zinc-400 max-w-xl mb-6 leading-relaxed font-light"
            >
              Saya adalah mahasiswa Teknologi Informasi di Telkom University yang memiliki ketertarikan besar pada dunia pengembangan web, khususnya Front-End Development. Bagi saya, front-end bukan hanya tentang membuat tampilan yang menarik, tetapi juga tentang bagaimana pengguna dapat merasakan pengalaman yang nyaman, cepat, dan mudah saat menggunakan sebuah website.
            </motion.p>

            {/* Direct contact channels rendered with stunning minimalist styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="grid grid-cols-2 gap-3 max-w-lg mb-8"
            >
              {contacts.map((contact) => (
                <a
                  key={contact.title}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel p-3 rounded-md flex items-center gap-3 hover:bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800 transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded bg-zinc-950 border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-zinc-900 transition-all duration-300 shrink-0">
                    {contact.icon}
                  </div>
                  <div className="text-left overflow-hidden">
                    <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest leading-none">
                      {contact.title}
                    </p>
                    <p className="font-sans text-[11px] text-zinc-300 mt-1 truncate group-hover:text-amber-400 transition-colors">
                      {contact.value}
                    </p>
                  </div>
                </a>
              ))}
            </motion.div>

            {/* Core Specs Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-2 gap-8 pt-8 border-t border-zinc-900/80 max-w-lg"
            >
              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-400 mt-0.5">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Core Expertise</h4>
                  <p className="font-sans text-xs text-zinc-300 leading-normal">
                    Front-End Development
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="p-2 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-400 mt-0.5">
                  <Orbit className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Focus</h4>
                  <p className="font-sans text-xs text-zinc-300 leading-normal">
                    UI Implementation &amp;<br />Web Experience
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Media Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center items-center"
            id="hero-media"
          >
            <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] rounded-lg overflow-hidden bg-zinc-950/40 border border-white/5 pointer-events-none shadow-2xl">
              <img
                alt="Reza Fahlevi Khuzaini"
                className="w-full h-full object-cover select-none"
                src="/foto/reza1.jpeg"
                style={{
                  WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 95%)',
                  maskImage: 'radial-gradient(circle at center, black 40%, transparent 95%)'
                }}
              />
            </div>

            {/* Elegant blurred ambient background backing the avatar */}
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-amber-500/10 blur-[90px] rounded-full -z-10 mix-blend-screen pointer-events-none" />
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-blue-500/5 blur-[90px] rounded-full -z-10 mix-blend-screen pointer-events-none" />
          </motion.div>

        </div>
      </div>

      {/* Modern bottom separator line with a clean fade */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
    </section>
  );
}
