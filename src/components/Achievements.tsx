import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../data';
import { Award, Zap, Cpu } from 'lucide-react';

export default function Achievements() {
  // Mapping string identifiers to React components dynamically
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="w-8 h-8 text-amber-400" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-amber-400" />;
      case 'Cpu':
        return <Cpu className="w-8 h-8 text-amber-400" />;
      default:
        return <Award className="w-8 h-8 text-amber-400" />;
    }
  };

  return (
    <section className="py-24 bg-[#070708] border-y border-zinc-950 relative" id="achievements">
      {/* Visual Ambient Grid Backing */}
      <div className="absolute inset-0 bg-[radial-gradient(#1c1c20_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Header Elements */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-3">
            Milestones &amp; Recognition
          </span>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">
            Achievements
          </h2>
          <div className="w-12 h-1 bg-amber-400 mx-auto mt-4 rounded-full opacity-60" />
        </div>

        {/* Dynamic Achievements List Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {ACHIEVEMENTS.map((achievement, idx) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                key={achievement.id}
                className="glass-panel p-8 md:p-10 rounded-lg border-l-[3px] border-l-amber-400/80 hover:border-l-amber-400 flex flex-col justify-between h-full group transition-all duration-300"
                id={`achievement-card-${achievement.id}`}
              >
                <div>
                  {/* Icon Area */}
                  <div className="mb-6 p-3 bg-zinc-950 rounded-md border border-zinc-900 inline-block group-hover:scale-105 transition-transform duration-300">
                    {getIcon(achievement.icon)}
                  </div>

                  {/* Title and Metadata */}
                  <h4 className="font-sans text-lg font-bold text-white mb-1 group-hover:text-amber-400 transition-colors duration-200">
                    {achievement.title}
                  </h4>
                  <p className="font-mono text-[11px] text-zinc-500 mb-4 tracking-wider uppercase">
                    {achievement.role} &bull; {achievement.organization}
                  </p>

                  {/* Body Copy */}
                  <p className="font-sans text-sm text-zinc-400 leading-relaxed font-light">
                    {achievement.description}
                  </p>
                </div>

                {/* Date stamp in bottom card margin */}
                <div className="mt-8 pt-4 border-t border-zinc-950 font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                  {achievement.date}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Small motivational quote */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-mono text-[10px] text-zinc-600 uppercase tracking-widest mt-12"
        >
          Consistently iterating to shape high-fidelity performant software.
        </motion.p>
      </div>
    </section>
  );
}
