import React from 'react';
import { Mail, Phone, Github, Linkedin, Globe, ExternalLink } from 'lucide-react';

export default function Preview({ data, template }) {
  const { personal, profile, strengths, techStack, projects, whyFit } = data;

  // Render contacts with safe links
  const renderGitHubLink = (url) => {
    if (!url) return '';
    let clean = url.replace(/https?:\/\/(www\.)?/i, '');
    if (!clean.toLowerCase().startsWith('github.com')) {
      clean = 'github.com/' + clean;
    }
    return clean;
  };

  const renderLinkedInLink = (url) => {
    if (!url) return '';
    let clean = url.replace(/https?:\/\/(www\.)?/i, '');
    if (!clean.toLowerCase().startsWith('linkedin.com')) {
      clean = 'linkedin.com/in/' + clean;
    }
    return clean;
  };

  const renderWebsiteLink = (url) => {
    if (!url) return '';
    let clean = url.replace(/https?:\/\/(www\.)?/i, '');
    return clean;
  };

  // Dynamic pagination logic:
  // Page 1: Profile + Strengths + Tech Stack
  // Page 2: Projects (0 to 4)
  // Page 3: Projects (4 to 8) - only if projects count > 4
  // Page 4 (or Page 3 if projects <= 4): Why Fit + Links + Note
  
  const hasPage3 = projects.length > 4;
  const page2Projects = projects.slice(0, 4);
  const page3Projects = hasPage3 ? projects.slice(4, 8) : [];
  const extraProjects = projects.slice(8); // projects 8+

  const getTemplateClass = () => {
    switch (template) {
      case 'corporate': return 'tmpl-corporate';
      case 'creative': return 'tmpl-creative';
      default: return 'tmpl-minimalist';
    }
  };

  return (
    <div className={`preview-panel ${getTemplateClass()}`}>
      
      {/* ================= PAGE 1 ================= */}
      <div className="preview-page">
        {/* Header */}
        <div className="portfolio-header">
          <h1 className="portfolio-name">{personal.name || "Nama Anda"}</h1>
          <p className="portfolio-title">{personal.title || "Headline Profesional IT"}</p>
          
          <div className="portfolio-contact">
            {personal.email && (
              <a href={`mailto:${personal.email}`} className="contact-item">
                <Mail size={14} />
                <span>{personal.email}</span>
              </a>
            )}
            {personal.phone && (
              <span className="contact-item">
                <Phone size={14} />
                <span>{personal.phone}</span>
              </span>
            )}
            {personal.github && (
              <a href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`} target="_blank" rel="noopener noreferrer" className="contact-item">
                <Github size={14} />
                <span>{renderGitHubLink(personal.github)}</span>
              </a>
            )}
            {personal.linkedin && (
              <a href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="contact-item">
                <Linkedin size={14} />
                <span>{renderLinkedInLink(personal.linkedin)}</span>
              </a>
            )}
            {personal.website && (
              <a href={personal.website.startsWith('http') ? personal.website : `https://${personal.website}`} target="_blank" rel="noopener noreferrer" className="contact-item">
                <Globe size={14} />
                <span>{renderWebsiteLink(personal.website)}</span>
              </a>
            )}
          </div>
        </div>

        {/* Profile */}
        {profile && (
          <div className="portfolio-section">
            <h2 className="portfolio-section-title">Profile</h2>
            <p className="profile-text">{profile}</p>
          </div>
        )}

        {/* Core Strengths */}
        {strengths && strengths.length > 0 && (
          <div className="portfolio-section">
            <h2 className="portfolio-section-title">Core Strengths</h2>
            <table className="strengths-table">
              <tbody>
                {strengths.map((str, index) => (
                  <tr key={index}>
                    <td className="strength-name-cell">{str.title}</td>
                    <td className="strength-desc-cell">{str.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Selected Technology Stack */}
        {techStack && techStack.length > 0 && (
          <div className="portfolio-section">
            <h2 className="portfolio-section-title">Selected Technology Stack</h2>
            <div className="tech-grid">
              {techStack.map((tech, index) => (
                <div key={index} className="tech-card">
                  <div className="tech-card-category">{tech.category}</div>
                  <div className="tech-card-tags">
                    {tech.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="tech-card-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="page-footer">
          <span>{personal.name} - Portfolio</span>
          <span>Halaman 1</span>
        </div>
      </div>

      {/* ================= PAGE 2 ================= */}
      {page2Projects.length > 0 && (
        <div className="preview-page">
          <div className="portfolio-section" style={{ marginTop: 0 }}>
            <h2 className="portfolio-section-title">Selected Projects</h2>
            
            {page2Projects.map((proj, idx) => (
              <div key={proj.id} className="project-card">
                <div className="project-header-row">
                  <span className="project-name-link">
                    {idx + 1}. {proj.name}
                    {proj.link && (
                      <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                        <ExternalLink size={12} style={{ display: 'inline', marginLeft: '2px' }} />
                      </a>
                    )}
                  </span>
                  <span className="project-meta-info">{proj.type}</span>
                </div>
                
                <div className="project-body">
                  <p><span className="project-label">Overview: </span><span className="project-text">{proj.overview}</span></p>
                  <p><span className="project-label">Value: </span><span className="project-text">{proj.value}</span></p>
                  {proj.techStack && (
                    <div className="project-tech-row">
                      Tech Stack: {proj.techStack}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="page-footer">
            <span>{personal.name} - Portfolio</span>
            <span>Halaman 2</span>
          </div>
        </div>
      )}

      {/* ================= PAGE 3 (Conditional) ================= */}
      {hasPage3 && page3Projects.length > 0 && (
        <div className="preview-page">
          <div className="portfolio-section" style={{ marginTop: 0 }}>
            <h2 className="portfolio-section-title">Selected Projects (Lanjutan)</h2>
            
            {page3Projects.map((proj, idx) => (
              <div key={proj.id} className="project-card">
                <div className="project-header-row">
                  <span className="project-name-link">
                    {idx + 5}. {proj.name}
                    {proj.link && (
                      <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                        <ExternalLink size={12} style={{ display: 'inline', marginLeft: '2px' }} />
                      </a>
                    )}
                  </span>
                  <span className="project-meta-info">{proj.type}</span>
                </div>
                
                <div className="project-body">
                  <p><span className="project-label">Overview: </span><span className="project-text">{proj.overview}</span></p>
                  <p><span className="project-label">Value: </span><span className="project-text">{proj.value}</span></p>
                  {proj.techStack && (
                    <div className="project-tech-row">
                      Tech Stack: {proj.techStack}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="page-footer">
            <span>{personal.name} - Portfolio</span>
            <span>Halaman 3</span>
          </div>
        </div>
      )}

      {/* ================= PAGE 4 (or 3) ================= */}
      <div className="preview-page">
        {/* Render extra projects 8+ if they exist */}
        {extraProjects.length > 0 && (
          <div className="portfolio-section" style={{ marginTop: 0, marginBottom: '1.5rem' }}>
            <h2 className="portfolio-section-title">Tambahan Proyek</h2>
            {extraProjects.map((proj, idx) => (
              <div key={proj.id} className="project-card" style={{ marginBottom: '0.75rem' }}>
                <div className="project-header-row">
                  <span className="project-name-link" style={{ fontSize: '0.85rem' }}>
                    {idx + 9}. {proj.name}
                  </span>
                  <span className="project-meta-info" style={{ fontSize: '0.7rem' }}>{proj.type}</span>
                </div>
                <div className="project-body" style={{ fontSize: '0.75rem' }}>
                  <p><span className="project-label">Overview: </span><span className="project-text">{proj.overview}</span></p>
                  {proj.techStack && <div className="project-tech-row" style={{ fontSize: '0.65rem' }}>Tech Stack: {proj.techStack}</div>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Why Apple Developer Academy / Kesesuaian */}
        {whyFit && whyFit.length > 0 && (
          <div className="portfolio-section" style={{ marginTop: extraProjects.length > 0 ? '1rem' : 0 }}>
            <h2 className="portfolio-section-title">Why These Projects Fit Apple Developer Academy</h2>
            <p style={{ fontSize: '0.8rem', color: '#475569', marginBottom: '0.75rem', textAlign: 'justify' }}>
              Proyek-proyek ini dipilih karena menunjukkan kombinasi kemampuan teknis, kreativitas, dan orientasi pengguna. Fokus portofolio bukan hanya jumlah teknologi yang digunakan, tetapi bagaimana teknologi tersebut dipakai untuk membangun solusi nyata.
            </p>
            <div className="why-fit-grid">
              {whyFit.map((fit, index) => (
                <div key={index} className="why-fit-item">
                  <div className="why-fit-concept">{fit.concept}</div>
                  <div className="why-fit-desc">{fit.description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Additional Links */}
        <div className="portfolio-section">
          <h2 className="portfolio-section-title">Additional Links</h2>
          <div className="portfolio-contact" style={{ border: 'none', justifyContent: 'flex-start', paddingBottom: 0, gap: '1.5rem' }}>
            {personal.github && (
              <a href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`} target="_blank" rel="noopener noreferrer" className="contact-item">
                <Github size={14} />
                <span style={{ fontWeight: 600 }}>GitHub: {renderGitHubLink(personal.github)}</span>
              </a>
            )}
            {personal.website && (
              <a href={personal.website.startsWith('http') ? personal.website : `https://${personal.website}`} target="_blank" rel="noopener noreferrer" className="contact-item">
                <Globe size={14} />
                <span style={{ fontWeight: 600 }}>Website: {renderWebsiteLink(personal.website)}</span>
              </a>
            )}
            {personal.linkedin && (
              <a href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="contact-item">
                <Linkedin size={14} />
                <span style={{ fontWeight: 600 }}>LinkedIn: {renderLinkedInLink(personal.linkedin)}</span>
              </a>
            )}
          </div>
        </div>

        {/* Note */}
        <div className="portfolio-section" style={{ marginTop: '1.5rem' }}>
          <h2 className="portfolio-section-title">Note</h2>
          <div className="note-section">
            Portofolio ini disusun sebagai ringkasan proyek pilihan. Untuk penilaian teknis lebih mendalam, reviewer dapat membuka repository GitHub dan website yang dicantumkan.
          </div>
        </div>

        {/* Footer */}
        <div className="page-footer">
          <span>{personal.name} - Portfolio</span>
          <span>Halaman {hasPage3 ? 4 : 3}</span>
        </div>
      </div>

    </div>
  );
}
