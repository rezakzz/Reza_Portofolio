import { motion, useScroll, useSpring } from 'motion/react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Works from './components/Works';
import Footer from './components/Footer';

export default function App() {
  // Ultra-fast responsive scroll progress bar at the very top
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-[#0A0A0B] min-h-screen text-zinc-100 selection:bg-amber-400 selection:text-zinc-950 font-sans antialiased overflow-hidden">
      
      {/* Top scroll tracker header bar (high fidelity aspect) */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-amber-400 z-50 origin-[0%]" 
        style={{ scaleX }} 
      />

      {/* Sticky top menu */}
      <Navigation />

      {/* Structured core contents with high responsive layout density */}
      <main className="relative">
        <Hero />
        <Works />
      </main>

      {/* Sleek footer section */}
      <Footer />
    </div>
  );
}
