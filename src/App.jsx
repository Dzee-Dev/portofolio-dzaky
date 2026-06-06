import React, { useState, useEffect } from 'react';
import { defaultData } from './data/defaultData';
import Toolbar from './components/Toolbar';
import Editor from './components/Editor';
import Preview from './components/Preview';
import PortfolioHome from './components/PortfolioHome';
import { Code, Sparkles, Printer } from 'lucide-react';
import './styles/portfolio.css';

export default function App() {
  // Add view mode switcher state
  const [view, setView] = useState(() => {
    return localStorage.getItem('portfolio_view_dzaky') || 'portfolio';
  });

  // Load data from localStorage if it exists, otherwise use defaultData
  const [portfolioData, setPortfolioData] = useState(() => {
    const saved = localStorage.getItem('portfolio_data_dzaky');
    return saved ? JSON.parse(saved) : defaultData;
  });

  const [template, setTemplate] = useState(() => {
    return localStorage.getItem('portfolio_template_dzaky') || 'minimalist';
  });

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('portfolio_darkmode_dzaky') === 'true';
  });

  const [toastMessage, setToastMessage] = useState('');

  // Sync state changes with localStorage
  useEffect(() => {
    localStorage.setItem('portfolio_view_dzaky', view);
  }, [view]);

  useEffect(() => {
    localStorage.setItem('portfolio_data_dzaky', JSON.stringify(portfolioData));
  }, [portfolioData]);

  useEffect(() => {
    localStorage.setItem('portfolio_template_dzaky', template);
  }, [template]);

  useEffect(() => {
    localStorage.setItem('portfolio_darkmode_dzaky', darkMode);
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [darkMode]);

  // Show a temporary toast message
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleDataChange = (newData) => {
    setPortfolioData(newData);
  };

  const handleReset = () => {
    if (window.confirm("Apakah Anda yakin ingin meriset semua data kembali ke awal? Semua perubahan yang belum disimpan ke berkas JSON akan hilang.")) {
      setPortfolioData(defaultData);
      showToast("Data berhasil direset!");
    }
  };

  const handleExport = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(portfolioData, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `portfolio_${portfolioData.personal.name.toLowerCase().replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Data berhasil disimpan ke berkas JSON!");
  };

  const handleImport = (newData) => {
    // Basic structural validation
    if (newData && newData.personal && newData.projects && newData.techStack) {
      setPortfolioData(newData);
      showToast("Data berhasil dimuat dari berkas JSON!");
    } else {
      alert("Format berkas JSON tidak sesuai dengan data portofolio.");
    }
  };

  const handlePrint = () => {
    // Set document title temporarily to make default PDF save name beautiful
    const oldTitle = document.title;
    const cleanName = portfolioData.personal.name.replace(/\s+/g, '_');
    document.title = `Portfolio_${cleanName}`;
    
    // Trigger native browser print
    window.print();
    
    // Restore document title
    document.title = oldTitle;
  };

  return (
    <div className="app-root-container">
      {/* Sleek View Switcher Header */}
      <header className="view-header">
        <div className="view-header-logo">
          <Code size={24} />
          <span>Dzaky.Dev</span>
        </div>
        
        <div className="view-switcher-group">
          <button 
            className={`view-switch-btn ${view === 'portfolio' ? 'active' : ''}`}
            onClick={() => setView('portfolio')}
          >
            <Sparkles size={16} />
            <span>Interactive Portfolio</span>
          </button>
          <button 
            id="switch-builder-trigger"
            className={`view-switch-btn ${view === 'builder' ? 'active' : ''}`}
            onClick={() => setView('builder')}
          >
            <Printer size={16} />
            <span>CV PDF Builder</span>
          </button>
        </div>
        
        <div className="view-header-actions">
          {view === 'portfolio' ? (
            <button 
              className="sci-btn sci-btn-cyan" 
              style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }} 
              onClick={handlePrint}
            >
              <Printer size={16} />
              <span>Get CV PDF</span>
            </button>
          ) : (
            <span style={{ color: 'var(--sci-text-muted)', fontSize: '0.85rem', fontFamily: 'var(--sci-font-mono)' }}>
              MODE: BUILDER
            </span>
          )}
        </div>
      </header>

      {/* Main Content */}
      {view === 'portfolio' ? (
        <PortfolioHome 
          data={portfolioData} 
          onSwitchToBuilder={() => setView('builder')} 
        />
      ) : (
        <div className="app-container" style={{ height: 'calc(100vh - 65px)' }}>
          {/* Sleek Toolbar */}
          <Toolbar
            template={template}
            setTemplate={setTemplate}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            onReset={handleReset}
            onExport={handleExport}
            onImport={handleImport}
            onPrint={handlePrint}
          />

          {/* Main Workspace */}
          <main className="workspace">
            {/* Editor Form */}
            <Editor data={portfolioData} onChange={handleDataChange} />

            {/* Live A4 Preview */}
            <Preview data={portfolioData} template={template} />
          </main>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && <div className="alert-toast">{toastMessage}</div>}
    </div>
  );
}

