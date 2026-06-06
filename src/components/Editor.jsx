import React, { useState } from 'react';
import { 
  User, Briefcase, Award, Code, FolderGit2, Compass, Plus, Trash2, 
  ChevronDown, ChevronUp, ArrowUp, ArrowDown, ExternalLink 
} from 'lucide-react';

export default function Editor({ data, onChange }) {
  const [expandedProject, setExpandedProject] = useState(null);
  const [newTagInput, setNewTagInput] = useState({});

  // Helper: Update a nested key in data
  const updateData = (section, key, value) => {
    const updated = { ...data };
    if (key === null) {
      updated[section] = value;
    } else {
      updated[section] = { ...updated[section], [key]: value };
    }
    onChange(updated);
  };

  // 1. Personal Info
  const handlePersonalChange = (key, value) => {
    updateData('personal', key, value);
  };

  // 2. Strengths
  const handleStrengthChange = (index, key, value) => {
    const updated = [...data.strengths];
    updated[index] = { ...updated[index], [key]: value };
    updateData('strengths', null, updated);
  };

  const addStrength = () => {
    const updated = [...data.strengths, { title: "Strength Baru", description: "Deskripsi detail mengenai keahlian utama Anda." }];
    updateData('strengths', null, updated);
  };

  const removeStrength = (index) => {
    const updated = data.strengths.filter((_, i) => i !== index);
    updateData('strengths', null, updated);
  };

  // 3. Tech Stack
  const handleTechCategoryChange = (index, newCategory) => {
    const updated = [...data.techStack];
    updated[index] = { ...updated[index], category: newCategory };
    updateData('techStack', null, updated);
  };

  const addTechCategory = () => {
    const updated = [...data.techStack, { category: "Kategori Baru", skills: [] }];
    updateData('techStack', null, updated);
  };

  const removeTechCategory = (index) => {
    const updated = data.techStack.filter((_, i) => i !== index);
    updateData('techStack', null, updated);
  };

  const addSkillTag = (catIndex) => {
    const tag = newTagInput[catIndex]?.trim();
    if (!tag) return;

    const updated = [...data.techStack];
    if (!updated[catIndex].skills.includes(tag)) {
      updated[catIndex].skills = [...updated[catIndex].skills, tag];
      updateData('techStack', null, updated);
    }
    setNewTagInput({ ...newTagInput, [catIndex]: '' });
  };

  const removeSkillTag = (catIndex, tagIndex) => {
    const updated = [...data.techStack];
    updated[catIndex].skills = updated[catIndex].skills.filter((_, i) => i !== tagIndex);
    updateData('techStack', null, updated);
  };

  // 4. Projects
  const handleProjectChange = (id, key, value) => {
    const updated = data.projects.map(p => p.id === id ? { ...p, [key]: value } : p);
    updateData('projects', null, updated);
  };

  const addProject = () => {
    const newProj = {
      id: `proj-${Date.now()}`,
      name: "Proyek Baru",
      type: "Web Project",
      link: "https://github.com/Dzee-Dev",
      overview: "Ringkasan proyek mengenai tujuan pembangunan aplikasi.",
      value: "Nilai tambah proyek yang relevan untuk target reviewer.",
      techStack: "React, Node.js, SQLite"
    };
    const updated = [...data.projects, newProj];
    updateData('projects', null, updated);
    setExpandedProject(newProj.id);
  };

  const removeProject = (id) => {
    const updated = data.projects.filter(p => p.id !== id);
    updateData('projects', null, updated);
  };

  const moveProject = (index, direction) => {
    const updated = [...data.projects];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= updated.length) return;

    const temp = updated[index];
    updated[index] = updated[targetIndex];
    updated[targetIndex] = temp;
    updateData('projects', null, updated);
  };

  // 5. Why Fit
  const handleWhyFitChange = (index, key, value) => {
    const updated = [...data.whyFit];
    updated[index] = { ...updated[index], [key]: value };
    updateData('whyFit', null, updated);
  };

  return (
    <div className="editor-panel">
      {/* SECTION 1: Personal Info & Profile */}
      <div className="editor-section">
        <div className="section-header">
          <h2 className="section-title">
            <User size={18} />
            <span>Info Pribadi & Profil</span>
          </h2>
        </div>
        
        <div className="form-group">
          <label className="form-label">Nama Lengkap</label>
          <input
            type="text"
            className="form-input"
            value={data.personal.name}
            onChange={(e) => handlePersonalChange('name', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Gelar Profesional / Headline</label>
          <input
            type="text"
            className="form-input"
            value={data.personal.title}
            onChange={(e) => handlePersonalChange('title', e.target.value)}
          />
        </div>

        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              value={data.personal.email}
              onChange={(e) => handlePersonalChange('email', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Telepon</label>
            <input
              type="text"
              className="form-input"
              value={data.personal.phone}
              onChange={(e) => handlePersonalChange('phone', e.target.value)}
            />
          </div>
        </div>

        <div className="form-grid" style={{ marginTop: '1rem' }}>
          <div className="form-group">
            <label className="form-label">GitHub Link</label>
            <input
              type="text"
              className="form-input"
              value={data.personal.github}
              onChange={(e) => handlePersonalChange('github', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">LinkedIn Link</label>
            <input
              type="text"
              className="form-input"
              value={data.personal.linkedin}
              onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
            />
          </div>
        </div>

        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label className="form-label">Situs Web Utama</label>
          <input
            type="text"
            className="form-input"
            value={data.personal.website}
            onChange={(e) => handlePersonalChange('website', e.target.value)}
          />
        </div>

        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label className="form-label">Pernyataan Profil</label>
          <textarea
            className="form-textarea"
            value={data.profile}
            onChange={(e) => updateData('profile', null, e.target.value)}
            placeholder="Tulis ringkasan singkat profil profesional Anda..."
          />
        </div>
      </div>

      {/* SECTION 2: Core Strengths */}
      <div className="editor-section">
        <div className="section-header">
          <h2 className="section-title">
            <Award size={18} />
            <span>Keahlian Utama (Core Strengths)</span>
          </h2>
          <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={addStrength}>
            <Plus size={14} /> Tambah
          </button>
        </div>

        {data.strengths.map((str, index) => (
          <div key={index} className="list-editor-item">
            <div className="list-editor-item-content">
              <input
                type="text"
                className="form-input"
                style={{ fontWeight: 600 }}
                value={str.title}
                onChange={(e) => handleStrengthChange(index, 'title', e.target.value)}
                placeholder="Judul Keahlian"
              />
              <textarea
                className="form-textarea"
                style={{ minHeight: '60px' }}
                value={str.description}
                onChange={(e) => handleStrengthChange(index, 'description', e.target.value)}
                placeholder="Deskripsi Keahlian"
              />
            </div>
            <button className="btn-danger" onClick={() => removeStrength(index)} title="Hapus keahlian">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* SECTION 3: Technology Stack */}
      <div className="editor-section">
        <div className="section-header">
          <h2 className="section-title">
            <Code size={18} />
            <span>Teknologi (Tech Stack)</span>
          </h2>
          <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={addTechCategory}>
            <Plus size={14} /> Kategori
          </button>
        </div>

        {data.techStack.map((cat, catIndex) => (
          <div key={catIndex} className="tech-category-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <input
                type="text"
                className="form-input"
                style={{ fontWeight: 700, border: 'none', borderBottom: '1px solid var(--border-color)', padding: '0.25rem', width: '70%' }}
                value={cat.category}
                onChange={(e) => handleTechCategoryChange(catIndex, e.target.value)}
              />
              <button className="btn-danger" onClick={() => removeTechCategory(catIndex)} title="Hapus kategori">
                <Trash2 size={14} />
              </button>
            </div>

            <div className="tech-tags-list">
              {cat.skills.map((skill, tagIndex) => (
                <span key={tagIndex} className="tech-tag-badge">
                  {skill}
                  <button className="btn-tag-remove" onClick={() => removeSkillTag(catIndex, tagIndex)}>&times;</button>
                </span>
              ))}
            </div>

            <div className="add-tag-form">
              <input
                type="text"
                className="form-input"
                style={{ padding: '0.3rem 0.5rem', fontSize: '0.8rem' }}
                placeholder="Tambah teknologi..."
                value={newTagInput[catIndex] || ''}
                onChange={(e) => setNewTagInput({ ...newTagInput, [catIndex]: e.target.value })}
                onKeyDown={(e) => { if (e.key === 'Enter') { addSkillTag(catIndex); e.preventDefault(); } }}
              />
              <button className="btn btn-secondary" style={{ padding: '0.3rem 0.6rem' }} onClick={() => addSkillTag(catIndex)}>
                <Plus size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* SECTION 4: Selected Projects */}
      <div className="editor-section">
        <div className="section-header">
          <h2 className="section-title">
            <FolderGit2 size={18} />
            <span>Proyek Pilihan (Projects)</span>
          </h2>
          <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={addProject}>
            <Plus size={14} /> Proyek
          </button>
        </div>

        {data.projects.map((proj, index) => {
          const isExpanded = expandedProject === proj.id;
          return (
            <div key={proj.id} className="project-editor-card">
              <div 
                className="project-editor-header"
                onClick={() => setExpandedProject(isExpanded ? null : proj.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div className="reorder-btns" onClick={(e) => e.stopPropagation()}>
                    <button 
                      className="reorder-btn" 
                      onClick={() => moveProject(index, -1)}
                      disabled={index === 0}
                      title="Pindahkan ke atas"
                    >
                      <ChevronUp size={14} />
                    </button>
                    <button 
                      className="reorder-btn" 
                      onClick={() => moveProject(index, 1)}
                      disabled={index === data.projects.length - 1}
                      title="Pindahkan ke bawah"
                    >
                      <ChevronDown size={14} />
                    </button>
                  </div>
                  <span className="project-editor-title">{proj.name || 'Proyek Tanpa Nama'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="form-label" style={{ margin: 0, fontSize: '0.75rem', backgroundColor: 'var(--bg-card)', padding: '0.15rem 0.35rem', borderRadius: '4px' }}>
                    {proj.type}
                  </span>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </div>

              {isExpanded && (
                <div className="project-editor-body">
                  <div className="form-group">
                    <label className="form-label">Nama Proyek</label>
                    <input
                      type="text"
                      className="form-input"
                      value={proj.name}
                      onChange={(e) => handleProjectChange(proj.id, 'name', e.target.value)}
                    />
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Tipe Proyek</label>
                      <input
                        type="text"
                        className="form-input"
                        value={proj.type}
                        onChange={(e) => handleProjectChange(proj.id, 'type', e.target.value)}
                        placeholder="Contoh: Web Project / GitHub Repository"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Tautan Proyek</label>
                      <input
                        type="text"
                        className="form-input"
                        value={proj.link}
                        onChange={(e) => handleProjectChange(proj.id, 'link', e.target.value)}
                        placeholder="Tautan GitHub / Website"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Overview (Apa yang dikerjakan)</label>
                    <textarea
                      className="form-textarea"
                      style={{ minHeight: '70px' }}
                      value={proj.overview}
                      onChange={(e) => handleProjectChange(proj.id, 'overview', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Value (Nilai Tambah / Relevansi)</label>
                    <textarea
                      className="form-textarea"
                      style={{ minHeight: '70px' }}
                      value={proj.value}
                      onChange={(e) => handleProjectChange(proj.id, 'value', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Tech Stack (Tulis pisahkan koma)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={proj.techStack}
                      onChange={(e) => handleProjectChange(proj.id, 'techStack', e.target.value)}
                    />
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                    <button 
                      className="btn btn-secondary" 
                      style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)', backgroundColor: '#fff5f5' }}
                      onClick={() => removeProject(proj.id)}
                    >
                      <Trash2 size={14} className="btn-icon" /> Hapus Proyek
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* SECTION 5: Why Fit / Motivation */}
      <div className="editor-section">
        <div className="section-header">
          <h2 className="section-title">
            <Compass size={18} />
            <span>Kesesuaian Target & Motivasi</span>
          </h2>
        </div>

        {data.whyFit.map((fit, index) => (
          <div key={index} className="form-group" style={{ marginBottom: '1.25rem', borderBottom: index < data.whyFit.length - 1 ? '1px dashed var(--border-color)' : 'none', paddingBottom: '0.75rem' }}>
            <input
              type="text"
              className="form-input"
              style={{ fontWeight: 700, marginBottom: '0.35rem' }}
              value={fit.concept}
              onChange={(e) => handleWhyFitChange(index, 'concept', e.target.value)}
            />
            <textarea
              className="form-textarea"
              style={{ minHeight: '60px' }}
              value={fit.description}
              onChange={(e) => handleWhyFitChange(index, 'description', e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
