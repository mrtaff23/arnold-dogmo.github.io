import React, { useState, useEffect } from 'react';
import {
  Github, Linkedin, Mail, ExternalLink, Database,
  Smartphone, Globe, Terminal, Layers, Moon, Sun,
  Cpu, ArrowRight, Zap, Briefcase, GraduationCap, MapPin,
  Award, Heart, Languages, Target, Users, BarChart3, Wrench, Palette, CheckCircle2,
} from 'lucide-react';
import {
  PERSONAL_INFO, EXPERIENCE, VOLUNTEERING, PROJECTS_DATA,
  SKILLS, EDUCATION, LANGUAGES, INTERESTS,
} from './data';

const CATEGORIES = [
  { id: 'all', label: 'All Projects', icon: Layers },
  { id: 'ml', label: 'AI & Machine Learning', icon: Cpu },
  { id: 'data', label: 'Data Science', icon: BarChart3 },
  { id: 'app', label: 'App Dev', icon: Smartphone },
  { id: 'web', label: 'Web Dev', icon: Globe },
];

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
];

const SKILL_ICONS = {
  'Programming & AI': Cpu,
  'Frameworks & Tools': Wrench,
  'Databases & Analytics': Database,
  'UX & Design': Palette,
  'Software Quality': CheckCircle2,
};

const CATEGORY_STYLES = {
  ml: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
  data: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  app: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  web: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
};

// --- COMPONENTS ---

const Typewriter = ({ lines }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    const fullText = lines[loopNum % lines.length];
    let delay = isDeleting ? 30 : 80;

    if (!isDeleting && text === fullText) delay = 1500;

    const timer = setTimeout(() => {
      if (!isDeleting && text === fullText) {
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum((n) => n + 1);
      } else {
        setText(isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1));
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, lines]);

  return <span className="border-r-2 border-blue-500 pr-1">{text}</span>;
};

const SectionTitle = ({ id, icon: Icon, children }) => (
  <h2 id={id} className="scroll-mt-24 text-2xl md:text-3xl font-extrabold mb-8 flex items-center gap-3">
    <span className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
      <Icon size={22} />
    </span>
    {children}
  </h2>
);

const Card = ({ className = '', children }) => (
  <div className={`bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 ${className}`}>
    {children}
  </div>
);

const StatCard = ({ label, value, icon: Icon, delay }) => (
  <div
    className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4 animate-in slide-in-from-bottom-4 duration-700 fill-mode-both"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400">
      <Icon size={24} />
    </div>
    <div>
      <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
      <div className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide">{label}</div>
    </div>
  </div>
);

const ProjectCard = ({ project }) => (
  <div className="group relative bg-white dark:bg-slate-800 rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-200 dark:border-slate-700 h-full flex flex-col overflow-hidden animate-in fade-in zoom-in duration-500">
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

    <div className="relative z-10 flex flex-col flex-grow p-6">
      <div className="flex justify-between items-start mb-4 gap-2">
        <div className="flex flex-wrap gap-2">
          <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full ${CATEGORY_STYLES[project.category]}`}>
            {CATEGORIES.find((c) => c.id === project.category)?.label}
          </span>
          {project.tag && (
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              {project.tag}
            </span>
          )}
        </div>
        <div className="bg-slate-100 dark:bg-slate-700 p-2 rounded-full text-slate-500 dark:text-slate-300 shrink-0">
          {project.subCategory === 'ml' && <Cpu size={18} />}
          {project.subCategory === 'datascience' && <Database size={18} />}
          {project.subCategory === 'web' && <Globe size={18} />}
          {project.subCategory === 'app' && <Smartphone size={18} />}
          {project.subCategory === 'software' && <Terminal size={18} />}
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 leading-relaxed">
        {project.description}
      </p>

      {project.contributions?.length > 0 && (
        <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1.5 mb-4 flex-grow">
          {project.contributions.map((c, i) => (
            <li key={i} className="flex gap-2">
              <span className="text-blue-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      )}

      {project.badge && (
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mb-4">
          <Award size={16} /> {project.badge}
        </div>
      )}

      <div className="mt-auto pt-4">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t, i) => (
            <span key={i} className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-700/50 px-2 py-1 rounded border border-slate-100 dark:border-slate-600">
              {t}
            </span>
          ))}
        </div>

        {(project.links.github || project.links.demo || project.links.colab) && (
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
            <div className="flex gap-3">
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors" title="View Code">
                  <Github size={18} />
                </a>
              )}
              {project.links.demo && (
                <a href={project.links.demo} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors" title="Live Demo">
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
            {project.links.colab && (
              <a
                href={project.links.colab}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-bold text-orange-600 bg-orange-50 hover:bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:hover:bg-orange-900/30 px-3 py-1.5 rounded-full transition-colors"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg" alt="Colab" className="w-4 h-4" />
                <span>Open in Colab</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  </div>
);

const BulletList = ({ points }) => (
  <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
    {points.map((p, i) => (
      <li key={i} className="flex gap-2">
        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
        <span>{p}</span>
      </li>
    ))}
  </ul>
);

const App = () => {
  const [darkMode, setDarkMode] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches,
  );
  const [viewState, setViewState] = useState('landing'); // 'landing', 'transitioning', 'dashboard'
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const handleEnterDashboard = () => {
    setViewState('transitioning');
    setTimeout(() => setViewState('dashboard'), 2200);
  };

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  const technologiesKnown = `${new Set(SKILLS.flatMap((s) => s.items)).size}+`;

  const themeToggle = (extra = '') => (
    <button
      onClick={() => setDarkMode(!darkMode)}
      aria-label="Toggle dark mode"
      className={`p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:scale-110 transition-transform ${extra}`}
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );

  const pageBg = darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900';

  // --- Landing Screen ---
  if (viewState === 'landing') {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-500 relative ${pageBg}`}>
        {themeToggle('absolute top-6 right-6')}

        <div className="max-w-2xl px-6 text-center animate-in fade-in zoom-in duration-700">
          <div className="w-24 h-24 mx-auto bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-4xl font-bold text-white mb-8 shadow-lg shadow-blue-500/30">
            {PERSONAL_INFO.initials}
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-3">
            Hi, I'm {PERSONAL_INFO.name}
          </h1>
          <p className="text-base md:text-lg font-semibold text-blue-600 dark:text-blue-400 mb-4">
            {PERSONAL_INFO.role}
          </p>
          <div className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 h-20 mb-8 font-light flex items-center justify-center">
            <Typewriter lines={PERSONAL_INFO.typewriterLines} />
          </div>

          <button
            onClick={handleEnterDashboard}
            className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-slate-900 dark:bg-blue-600 rounded-full hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600"
          >
            Explore Portfolio
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>
      </div>
    );
  }

  // --- Transition Screen ---
  if (viewState === 'transitioning') {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500 ${pageBg}`}>
        <div className="animate-in fade-in zoom-in duration-500 text-center px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 mb-6 leading-tight">
            "Thinking of hiring me?"
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 animate-pulse font-medium">
            I hope I'll convince you.
          </p>
        </div>
      </div>
    );
  }

  // --- Dashboard Screen ---
  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans selection:bg-blue-200 dark:selection:bg-blue-900 ${pageBg}`}>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <span className="text-xl font-bold tracking-tight flex items-center gap-2 cursor-pointer shrink-0" onClick={() => setViewState('landing')}>
            <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
            {PERSONAL_INFO.name}
          </span>

          <div className="hidden lg:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{l.label}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex gap-4 pr-4 border-r border-slate-200 dark:border-slate-700">
              {PERSONAL_INFO.socials.github && (
                <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-blue-600 transition-colors"><Github size={20} /></a>
              )}
              {PERSONAL_INFO.socials.linkedin && (
                <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-blue-600 transition-colors"><Linkedin size={20} /></a>
              )}
              <a href={PERSONAL_INFO.socials.email} aria-label="Email" className="hover:text-blue-600 transition-colors"><Mail size={20} /></a>
            </div>
            {themeToggle()}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">

        {/* About & Stats */}
        <section>
          <h1 className="text-4xl font-extrabold mb-8 animate-in slide-in-from-bottom-2 duration-700">
            My <span className="text-blue-600 dark:text-blue-400">Dashboard</span>
          </h1>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <StatCard label="Projects" value={PROJECTS_DATA.length} icon={Briefcase} delay={100} />
            <StatCard label="Technologies" value={technologiesKnown} icon={Zap} delay={200} />
            <StatCard label="Languages (C1)" value={LANGUAGES.length} icon={Languages} delay={300} />
            <StatCard label="Career goal" value={PERSONAL_INFO.goal} icon={Target} delay={400} />
          </div>

          <SectionTitle id="about" icon={Users}>About Me</SectionTitle>
          <div className="grid lg:grid-cols-3 gap-6">
            <Card className="p-6 lg:col-span-2">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{PERSONAL_INFO.summary}</p>
              <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Open to bachelor thesis opportunities
              </div>
            </Card>
            <Card className="p-6 space-y-4 text-sm">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                <MapPin size={18} className="text-blue-600 dark:text-blue-400" /> {PERSONAL_INFO.location}
              </div>
              <a href={PERSONAL_INFO.socials.email} className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 break-all">
                <Mail size={18} className="text-blue-600 dark:text-blue-400 shrink-0" /> {PERSONAL_INFO.email}
              </a>
              {PERSONAL_INFO.socials.github && (
                <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400">
                  <Github size={18} className="text-blue-600 dark:text-blue-400" /> GitHub
                </a>
              )}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <div className="font-semibold mb-2 flex items-center gap-2"><Languages size={16} /> Languages</div>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((l) => (
                    <span key={l.name} className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                      {l.name} <span className="font-bold text-blue-600 dark:text-blue-400">{l.level}</span>
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Experience */}
        <section>
          <SectionTitle id="experience" icon={Briefcase}>Experience</SectionTitle>
          <div className="relative border-l-2 border-slate-200 dark:border-slate-700 ml-3 space-y-10">
            {EXPERIENCE.map((job) => (
              <div key={job.company} className="relative pl-8">
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-slate-50 dark:ring-slate-900" />
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <h3 className="text-xl font-bold">
                    {job.company} <span className="text-slate-500 dark:text-slate-400 font-normal text-base">· {job.location}</span>
                  </h3>
                  <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">{job.period}</span>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {job.roles.map((role) => (
                    <Card key={role.title} className="p-5">
                      <h4 className="font-semibold mb-3">{role.title}</h4>
                      <BulletList points={role.points} />
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <SectionTitle id="projects" icon={Layers}>Projects</SectionTitle>
          <div className="mb-10 overflow-x-auto pb-2">
            <div className="flex gap-2 w-max">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300
                      ${isActive
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500'
                      }`}
                  >
                    <Icon size={16} />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <p className="text-center py-20 text-slate-500">No projects found in this category.</p>
          )}
        </section>

        {/* Skills */}
        <section>
          <SectionTitle id="skills" icon={Zap}>Skills & Tools</SectionTitle>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((s) => {
              const Icon = SKILL_ICONS[s.group] || Zap;
              return (
                <Card key={s.group} className="p-6">
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <Icon size={18} className="text-blue-600 dark:text-blue-400" /> {s.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <span key={item} className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Education */}
        <section>
          <SectionTitle id="education" icon={GraduationCap}>Education</SectionTitle>
          <div className="grid md:grid-cols-3 gap-6">
            {EDUCATION.map((e) => (
              <Card key={e.school} className="p-6 flex flex-col">
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">{e.period}</span>
                <h3 className="text-lg font-bold">{e.school}</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">{e.degree}</p>
                <div className="text-xs uppercase tracking-wide font-semibold text-slate-500 dark:text-slate-400 mb-2">Relevant courses</div>
                <div className="flex flex-wrap gap-1.5">
                  {e.courses.map((c) => (
                    <span key={c} className="text-xs px-2 py-1 rounded bg-slate-50 dark:bg-slate-700/50 border border-slate-100 dark:border-slate-600 text-slate-600 dark:text-slate-300">
                      {c}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Volunteering & Interests */}
        <section className="grid lg:grid-cols-2 gap-10">
          <div>
            <SectionTitle id="volunteering" icon={Users}>Volunteering</SectionTitle>
            <div className="space-y-4">
              {VOLUNTEERING.map((v) => (
                <Card key={v.org} className="p-5">
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 mb-3">{v.org}</p>
                  <BulletList points={v.points} />
                </Card>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle id="interests" icon={Heart}>Interests & Hobbies</SectionTitle>
            <Card className="p-5">
              <BulletList points={INTERESTS} />
            </Card>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="text-center">
          <Card className="p-10 bg-gradient-to-br from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-800 border-0 text-white">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-3">Let's work together</h2>
            <p className="text-blue-100 mb-6 max-w-xl mx-auto">
              Looking for a partner company for my bachelor thesis in AI, ML or process automation.
            </p>
            <a href={PERSONAL_INFO.socials.email} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-blue-700 font-bold hover:scale-105 transition-transform">
              <Mail size={18} /> Get in touch
            </a>
          </Card>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name} · {PERSONAL_INFO.role}</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
