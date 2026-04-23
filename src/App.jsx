import { projects } from './data/projects';

function App() {
  const skills = [
    { category: "Backend", items: ["Node.js", "Laravel", "MySQL", "PHP"] },
    { category: "Frontend", items: ["React", "Tailwind CSS v4", "Next.js"] },
    { category: "DevOps & Mobile", items: ["Docker", "React Native", "Git", "UML"] }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 md:p-20 font-sans selection:bg-orange-500 selection:text-white">
      
      {/* Hero Section */}
      <header className="mb-32">
        <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase italic mb-6">
          Aymane Boulharjane<span className="text-orange-600">.</span>
        </h1>
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <p className="text-zinc-500 max-w-md text-sm leading-relaxed uppercase tracking-[0.2em] font-medium border-l-2 border-orange-600 pl-4">
            Full Stack Developer / ISTA Student / Founder of <span className="text-white font-bold underline decoration-orange-600 underline-offset-4">AYK WEAR</span>
          </p>
        </div>
      </header>

      {/* Projects Section */}
      <section className="mb-40">
        <h2 className="text-zinc-800 text-[10px] font-bold uppercase tracking-[0.5em] mb-12 border-b border-zinc-900 pb-4 flex justify-between items-center font-mono text-orange-600/50">
          [ SELECTED_WORKS_2026 ] <span>(02)</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {projects.map((project) => (
            <div key={project.id} className="group">
              <div className="relative aspect-video bg-zinc-900 mb-8 border border-zinc-800 group-hover:border-orange-600/50 transition-all duration-700 flex items-center justify-center overflow-hidden cursor-none">
                <span className="text-zinc-800 text-6xl font-black uppercase italic group-hover:scale-110 transition-transform duration-700 group-hover:text-orange-600/10">
                  {project.title.split(' ')[0]}
                </span>
                <div className="absolute bottom-4 right-4 text-[10px] font-mono text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                  View_Project_↗
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-3xl font-bold tracking-tight uppercase italic">{project.title}</h3>
                  <span className="text-orange-600 text-[10px] font-mono tracking-[0.2em] uppercase">{project.category.split(' ')[0]}</span>
                </div>
                <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-mono text-zinc-400 bg-zinc-900/40 px-2 py-1 border border-zinc-800/50 uppercase tracking-widest">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className="mb-40">
        <h2 className="text-zinc-800 text-[10px] font-bold uppercase tracking-[0.5em] mb-12 border-b border-zinc-900 pb-4 font-mono text-orange-600/50">
          [ TECHNICAL_STACK ]
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-left">
          {skills.map((skillGroup) => (
            <div key={skillGroup.category} className="space-y-8">
              <h3 className="text-white font-mono text-[10px] uppercase tracking-[0.3em] font-bold opacity-50 underline decoration-orange-600 decoration-2">
                // {skillGroup.category}
              </h3>
              <div className="flex flex-col gap-5">
                {skillGroup.items.map(skill => (
                  <div key={skill} className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter hover:text-orange-600 text-zinc-900 transition-all duration-300 cursor-default">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="mb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 bg-zinc-900/10 p-8 md:p-20 border border-zinc-900 rounded-[3rem]">
          <div className="space-y-10">
            <h2 className="text-6xl md:text-8xl font-black uppercase italic tracking-tighter leading-[0.85]">
              Let's build <br /> <span className="text-orange-600">Together</span>
            </h2>
            <div className="flex items-center gap-4">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                <p className="text-zinc-400 uppercase text-[10px] tracking-[0.4em] font-bold">Available for hire</p>
            </div>
          </div>
          
          <div className="space-y-10 flex flex-col justify-center">
            {/* WhatsApp Link */}
            <a href="https://wa.me/212716525579" target="_blank" rel="noreferrer" className="group block border-b border-zinc-800 pb-6">
              <span className="text-zinc-600 text-[10px] font-mono uppercase tracking-widest group-hover:text-orange-600 transition-colors font-bold">Chat_On_WhatsApp_</span>
              <p className="text-3xl font-black tracking-tighter uppercase italic group-hover:translate-x-2 transition-transform duration-300">+212 716 525 579</p>
            </a>
            
            {/* Social Links */}
            <div className="flex flex-wrap gap-8">
              <a href="https://github.com/aymane-xman" target="_blank" rel="noreferrer" className="text-xs font-black uppercase tracking-[0.2em] border-b-2 border-orange-600 hover:bg-orange-600 hover:text-white px-2 py-1 transition-all">GitHub</a>
              <a href="https://www.linkedin.com/in/aymane-boulharjane-48b38a34b/" target="_blank" rel="noreferrer" className="text-xs font-black uppercase tracking-[0.2em] border-b-2 border-orange-600 hover:bg-orange-600 hover:text-white px-2 py-1 transition-all">LinkedIn</a>
              <a href="https://www.instagram.com/aymane_boulhrjane?igsh=OWdhcWQ4bHJlMW5z&utm_source=qr" target="_blank" rel="noreferrer" className="text-xs font-black uppercase tracking-[0.2em] border-b-2 border-orange-600 hover:bg-orange-600 hover:text-white px-2 py-1 transition-all">Instagram</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-700 text-[9px] uppercase tracking-[0.4em] font-mono">
        <p>© 2026 ISTA - SALÉ, MOROCCO</p>
        <p>Built by Aymane Boulharjane</p>
      </footer>
    </div>
  );
}

export default App;