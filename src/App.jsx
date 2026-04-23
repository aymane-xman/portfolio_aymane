import { projects } from './data/projects';

function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-20 font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Header Section */}
      <header className="mb-24">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic mb-4">
          Aymane<span className="text-orange-600">.</span>
        </h1>
        <p className="text-zinc-500 max-w-md text-sm leading-relaxed uppercase tracking-[0.2em] font-medium">
          Full Stack Developer / ISTA Student  <span className="text-white font-bold">AYK WEAR</span>
        </p>
      </header>

      {/* Grid Projects */}
      <section>
        <h2 className="text-zinc-800 text-[10px] font-bold uppercase tracking-[0.5em] mb-12 border-b border-zinc-900 pb-4">
          Selected Projects (2026)
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {projects && projects.length > 0 ? (
            projects.map((project) => (
              <div key={project.id} className="group">
                {/* Image Placeholder with Hover Effect */}
                <div className="relative aspect-video bg-zinc-900 mb-6 border border-zinc-800 group-hover:border-orange-600/50 transition-all duration-700 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="text-zinc-800 text-5xl font-black uppercase italic group-hover:scale-110 transition-transform duration-700 group-hover:text-orange-600/10">
                    {project.title.split(' ')[0]}
                  </span>
                </div>
                
                {/* Project Info */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold tracking-tight uppercase italic">{project.title}</h3>
                    <span className="text-[10px] font-mono text-orange-600 border border-orange-600/20 px-2 py-0.5 rounded-full uppercase">
                      {project.category.split(' ')[0]}
                    </span>
                  </div>
                  
                  <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] font-mono text-zinc-400 bg-zinc-900/50 px-2 py-1 border border-zinc-800/50">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-zinc-600 font-mono text-sm italic">Loading projects data...</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-40 pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-[10px] uppercase tracking-widest">
        <div className="flex gap-6 italic">
          <span className="hover:text-white cursor-pointer transition-colors">GitHub</span>
          <span className="hover:text-white cursor-pointer transition-colors">LinkedIn</span>
          <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
        </div>
        <p>© 2026 ISTA - Salé, Morocco</p>
      </footer>
    </div>
  );
}

export default App;