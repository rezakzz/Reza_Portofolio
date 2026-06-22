import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Search, ArrowUpRight, Github, X, CheckCircle } from 'lucide-react';

export default function Works() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Advanced filtering logic - simplified to search only
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(project => {
      const matchesSearch = searchQuery === '' || 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.technologies.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesSearch;
    });
  }, [searchQuery]);

  return (
    <section className="py-24 max-w-7xl mx-auto px-6 md:px-8 relative" id="work">
      {/* Header element */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-3">
            PROJECT EXPERIENCE
          </span>
          <h2 className="font-sans text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Projects
          </h2>
        </div>
        
        {/* Subtle decorative separator line */}
        <div className="hidden md:block h-[1px] flex-1 bg-zinc-900 mx-10 mb-3" />
        
        <div className="flex items-center space-x-2">
          
        </div>
      </div>

      {/* Advanced Filter & Search controls - Category tabs removed to merge into a single unified list */}
      <div className="flex flex-col md:flex-row md:items-center justify-end gap-6 mb-12 pb-6 border-b border-zinc-900/40">
        
        {/* Dynamic Search Box */}
        <div className="relative w-full md:max-w-xs">
          <span className="absolute inset-y-0 left-3 flex items-center text-zinc-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search stack or titles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#121214]/60 border border-zinc-800 focus:border-zinc-500 hover:border-zinc-700 text-sm pl-10 pr-4 py-2.5 rounded-md text-zinc-200 placeholder-zinc-500 outline-none transition-all duration-300"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-3 flex items-center text-zinc-500 hover:text-zinc-300 text-xs"
            >
              Clear
            </button>
          )}
        </div>

      </div>

      {/* Grid allocation tailored precisely */}
      {filteredProjects.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-zinc-800 rounded-lg">
          <p className="text-zinc-500 text-sm">No projects found matching the specification.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-11">
          {filteredProjects.map((project, index) => {
            const gridSpan = 'md:col-span-12';
            const aspectClass = 'aspect-[16/8] md:aspect-[16/7]';

            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                key={project.id}
                onClick={() => setActiveProject(project)}
                className={`${gridSpan} group cursor-pointer flex flex-col`}
                id={`work-card-${project.id}`}
              >
                {/* Image Container with precise overlay styling */}
                <div className={`${aspectClass} w-full overflow-hidden rounded-md bg-[#161619] mb-5 relative border border-white/5`}>
                  <img
                    alt={project.title}
                    src={project.image}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                  />
                  
                  {/* Subtle dark layout gradients on hover to enrich look */}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-zinc-900/90 text-white font-sans text-xs tracking-wide px-4 py-2 border border-zinc-700 rounded-md shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <span>Quick Inspect</span>
                      <ArrowUpRight className="w-3 h-3 text-amber-400" />
                    </span>
                  </div>

                  {/* Performance overlay indicator inside card to show detail */}
                  {project.metrics && (
                    <div className="absolute top-3 right-3 bg-zinc-950/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-zinc-400 tracking-wider border border-white/5">
                      {project.metrics}
                    </div>
                  )}
                </div>

                {/* Narrative Details */}
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 block">
                  {project.category}
                </span>
                <h3 className="font-sans text-xl font-bold text-white group-hover:text-amber-400 transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="font-sans text-sm text-zinc-400 mt-2 font-light leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                {/* Mini Technologies Tag array */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="font-mono text-[10px] bg-zinc-900/60 text-zinc-400 px-2 py-0.5 rounded border border-white/5">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="font-mono text-[10px] text-zinc-600 self-center pl-1">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Case Study Details Modal / Lateral Overlay - highly polished */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-end" id="project-detail-modal">
            {/* Dark blur-overlay behind */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Lateral Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className="relative w-full max-w-xl h-full bg-[#0E0E10] border-l border-zinc-800 p-8 md:p-11 flex flex-col justify-between overflow-y-auto shadow-2xl z-10"
            >
              <div>
                {/* Header elements inside panel */}
                <div className="flex justify-between items-center mb-8">
                  <span className="font-mono text-xs text-amber-400 uppercase tracking-wider">
                    {activeProject.category} Project
                  </span>
                  <button
                    onClick={() => setActiveProject(null)}
                    className="p-1 px-2.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors text-xs flex items-center gap-1"
                  >
                    <span>Close</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Graphic media placeholder */}
                <div className="aspect-[16/10] w-full rounded-md overflow-hidden bg-zinc-900 mb-8 border border-white/5 relative">
                  <img 
                    alt={activeProject.title} 
                    src={activeProject.image} 
                    className="w-full h-full object-cover" 
                  />
                  {activeProject.metrics && (
                    <div className="absolute bottom-3 left-3 bg-zinc-950/90 text-white border border-white/10 text-xs px-3 py-1.5 rounded font-mono">
                      Metric Score: {activeProject.metrics}
                    </div>
                  )}
                </div>

                {/* Detailed content */}
                <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-white mb-4">
                  {activeProject.title}
                </h3>
                <p className="font-sans text-sm text-zinc-300 leading-relaxed font-light mb-6">
                  {activeProject.longDescription || activeProject.description}
                </p>

                {/* Stack breakdown */}
                <div className="mb-8">
                  <h4 className="font-sans text-xs font-bold text-zinc-300 uppercase tracking-widest mb-3">
                    Engineered Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <span 
                        key={tech} 
                        className="font-mono text-xs bg-zinc-900 text-zinc-300 px-3 py-1 rounded border border-white/5 hover:border-zinc-600 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Core project features bullet points */}
                <div className="mb-6">
                  <h4 className="font-sans text-xs font-bold text-zinc-300 uppercase tracking-widest mb-3">
                    Project Deliverables
                  </h4>
                  <ul className="space-y-2 text-xs text-zinc-400">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Menampilkan daftar tim Formula 1 dan katalog merchandise dalam tampilan website yang responsif.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Membangun antarmuka menggunakan HTML, CSS, dan JavaScript dengan nuansa visual bertema racing.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Menggunakan Laravel pada sisi backend untuk mendukung struktur aplikasi dan pengelolaan data.</span>
                    </li>
                  </ul>
                </div>

              </div>

              {/* Operations Footer */}
              <div className="grid grid-cols-1 gap-4 pt-6 border-t border-zinc-900/80 mt-8">
                <a
                  href={activeProject.links.github || '#'}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-zinc-800 hover:border-zinc-600 text-zinc-200 hover:text-white font-sans text-xs font-bold py-3.5 text-center rounded-md transition-all flex items-center justify-center gap-1.5"
                >
                  <Github className="w-4 h-4 text-zinc-400" />
                  <span>Explore Code</span>
                </a>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
