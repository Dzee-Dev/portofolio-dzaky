import React, { useState } from 'react';
import { 
  Terminal as TerminalIcon, 
  Cpu, 
  Globe, 
  Database, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code, 
  Sparkles, 
  Wrench, 
  BookOpen, 
  Layers, 
  Phone, 
  ArrowRight 
} from 'lucide-react';
import InteractiveTerminal from './InteractiveTerminal';

export default function PortfolioHome({ data, onSwitchToBuilder }) {
  const { personal, profile, strengths, techStack, projects, whyFit } = data;
  const [activeFilter, setActiveFilter] = useState('All');

  // Categorize projects based on metadata/techStack
  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'All') return true;
    
    const text = (project.name + ' ' + project.techStack + ' ' + project.overview + ' ' + project.type).toLowerCase();
    
    if (activeFilter === 'Web') {
      return text.includes('laravel') || text.includes('react') || text.includes('web') || text.includes('django') || text.includes('typescript') || text.includes('frontend') || text.includes('bootstrap');
    }
    if (activeFilter === 'Mobile') {
      return text.includes('flutter') || text.includes('android') || text.includes('kotlin') || text.includes('mobile') || text.includes('java');
    }
    if (activeFilter === 'IoT & AI') {
      return text.includes('esp32') || text.includes('c++') || text.includes('sensor') || text.includes('ai') || text.includes('python') || text.includes('smart') || text.includes('robot');
    }
    return true;
  });

  // Strengths icon selector
  const getStrengthIcon = (title) => {
    const t = title.toLowerCase();
    if (t.includes('product')) return <Layers size={22} />;
    if (t.includes('mobile') || t.includes('web') || t.includes('engineering')) return <Code size={22} />;
    if (t.includes('ai') || t.includes('iot') || t.includes('automation')) return <Cpu size={22} />;
    return <Sparkles size={22} />;
  };

  // Skill icons based on categories
  const getSkillCategoryIcon = (category) => {
    const c = category.toLowerCase();
    if (c.includes('web')) return <Globe size={18} className="skill-cat-icon" />;
    if (c.includes('backend') || c.includes('system')) return <Cpu size={18} className="skill-cat-icon" />;
    if (c.includes('mobile')) return <Layers size={18} className="skill-cat-icon" />;
    if (c.includes('cloud') || c.includes('database')) return <Database size={18} className="skill-cat-icon" />;
    return <Wrench size={18} className="skill-cat-icon" />;
  };

  // Generate skill levels manually or mock for visual design
  const getSkillLevel = (skillName) => {
    const s = skillName.toLowerCase();
    if (s.includes('react') || s.includes('laravel') || s.includes('javascript') || s.includes('php') || s.includes('flutter')) return { pct: '90%', desc: 'Advanced' };
    if (s.includes('next.js') || s.includes('typescript') || s.includes('python') || s.includes('django') || s.includes('mysql') || s.includes('android')) return { pct: '85%', desc: 'Proficient' };
    if (s.includes('esp32') || s.includes('c++') || s.includes('firebase') || s.includes('sqlite') || s.includes('git')) return { pct: '75%', desc: 'Competent' };
    return { pct: '80%', desc: 'Proficient' };
  };

  return (
    <div className="portfolio-home-root">
      {/* Sleek top navigation bar handled in parent App.jsx */}
      
      <div className="sci-container">
        {/* Hero Section */}
        <section className="hero-layout">
          <div className="hero-content">
            <div className="sci-badge">
              <span className="terminal-dot terminal-dot-green"></span> System Status: Online
            </div>
            <h1 className="hero-name">{personal.name}</h1>
            <p className="hero-title">{personal.title}</p>
            <p className="hero-desc">{profile}</p>
            
            <div className="hero-links">
              <a href="#projects" className="sci-btn sci-btn-cyan">
                Explore Modules <ArrowRight size={18} />
              </a>
              <button onClick={onSwitchToBuilder} className="sci-btn sci-btn-outline">
                Resume PDF Builder
              </button>
            </div>
          </div>
          
          <div className="profile-photo-wrapper">
            <div className="profile-photo-container">
              <img 
                src="/profile.png" 
                alt={personal.name} 
                className="profile-photo-img" 
                onError={(e) => {
                  // Fallback if the cropped photo does not render or load
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400";
                }}
              />
            </div>
          </div>
        </section>

        {/* Terminal Interactive Section */}
        <section id="terminal-cli" style={{ marginTop: '2rem' }}>
          <div className="sci-sec-header">
            <h2 className="sci-sec-title">Virtual Neural Interface</h2>
            <div className="sci-sec-subtitle">DzakyOS CLI Terminal</div>
          </div>
          <InteractiveTerminal personalData={personal} projectsData={projects} />
        </section>

        {/* Core Pillars / Strengths */}
        <section id="strengths">
          <div className="sci-sec-header">
            <h2 className="sci-sec-title">Core Development Pillars</h2>
            <div className="sci-sec-subtitle">Functional Capabilities</div>
          </div>
          <div className="pillars-grid">
            {strengths.map((str, idx) => (
              <div key={idx} className="pillar-card">
                <div className="pillar-icon-box">
                  {getStrengthIcon(str.title)}
                </div>
                <h3 className="pillar-title">{str.title}</h3>
                <p className="pillar-desc">{str.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Skill Matrix Grid */}
        <section id="skills">
          <div className="sci-sec-header">
            <h2 className="sci-sec-title">Technology Competency Registry</h2>
            <div className="sci-sec-subtitle">Acquired Stacks & Hardware Interface</div>
          </div>
          <div className="skills-matrix">
            {techStack.map((cat, idx) => (
              <div key={idx} className="skill-category-card">
                <h3 className="skill-category-title">
                  {getSkillCategoryIcon(cat.category)}
                  {cat.category}
                </h3>
                <div className="skill-items-list">
                  {cat.skills.map((skill, sIdx) => {
                    const level = getSkillLevel(skill);
                    return (
                      <div key={sIdx} className="skill-item-row">
                        <div className="skill-item-info">
                          <span className="skill-name">{skill}</span>
                          <span className="skill-level-text">{level.desc} ({level.pct})</span>
                        </div>
                        <div className="skill-bar-outer">
                          <div className="skill-bar-inner" style={{ width: level.pct }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Registry Section */}
        <section id="projects">
          <div className="sci-sec-header">
            <h2 className="sci-sec-title">Active Projects & Repositories</h2>
            <div className="sci-sec-subtitle">Core Specimen Showcase</div>
          </div>
          
          <div className="project-filters">
            {['All', 'Web', 'Mobile', 'IoT & AI'].map((filter) => (
              <button
                key={filter}
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-sci-card">
                <div className="project-sci-header">
                  <span className="project-type-tag">{project.type}</span>
                  <div className="project-links-icons">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link-icon" title="View Source/Deployment">
                        {project.link.includes('github') ? <Github size={18} /> : <ExternalLink size={18} />}
                      </a>
                    )}
                  </div>
                </div>
                <h3 className="project-sci-title">{project.name}</h3>
                <p className="project-sci-desc">{project.overview}</p>
                <div className="project-value-box">
                  <strong>Value:</strong> {project.value}
                </div>
                <div className="project-sci-tech">
                  {project.techStack.split(',').map((tech, tIdx) => (
                    <span key={tIdx} className="project-tech-badge">{tech.trim()}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Apple Developer Academy Spec (Why Fit) */}
        <section id="why-fit">
          <div className="sci-sec-header">
            <h2 className="sci-sec-title">Growth Mindset & Academy Alignment</h2>
            <div className="sci-sec-subtitle">Values Fit Mapping</div>
          </div>
          <div className="academy-grid">
            {whyFit.map((fit, idx) => (
              <div key={idx} className="academy-card">
                <span className="academy-concept">{fit.concept}</span>
                <h3 className="academy-title">Pillar #{idx + 1}</h3>
                <p className="academy-desc">{fit.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Cyber Themed Footer */}
      <footer className="sci-footer">
        <div className="sci-footer-content">
          <h2 className="sci-sec-title" style={{ fontSize: '1.4rem' }}>Connect with Dzaky</h2>
          
          <div className="sci-social-links">
            {personal.github && (
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="sci-social-btn" title="GitHub">
                <Github size={20} />
              </a>
            )}
            {personal.linkedin && (
              <a href={`https://${personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="sci-social-btn" title="LinkedIn">
                <Linkedin size={20} />
              </a>
            )}
            {personal.email && (
              <a href={`mailto:${personal.email}`} className="sci-social-btn" title="Email">
                <Mail size={20} />
              </a>
            )}
            {personal.website && (
              <a href={personal.website} target="_blank" rel="noopener noreferrer" className="sci-social-btn" title="Website">
                <Globe size={20} />
              </a>
            )}
          </div>
          
          <p className="sci-footer-text">
            Terima kasih telah berkunjung. Portofolio ini dibangun menggunakan React & CSS Grid.
          </p>
          <div className="sci-footer-signature">
            DzakyOS v1.0.0 © {new Date().getFullYear()} — Made with <span>♥</span> for Apple Developer Academy
          </div>
        </div>
      </footer>
    </div>
  );
}
