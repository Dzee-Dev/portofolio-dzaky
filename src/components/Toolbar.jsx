import React, { useRef } from 'react';
import { Download, Upload, RotateCcw, Printer, Sun, Moon, Code } from 'lucide-react';

export default function Toolbar({
  template,
  setTemplate,
  darkMode,
  setDarkMode,
  onReset,
  onExport,
  onImport,
  onPrint
}) {
  const fileInputRef = useRef(null);

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        onImport(data);
      } catch (err) {
        alert("Gagal membaca berkas JSON. Pastikan format berkas valid!");
      }
    };
    reader.readAsText(file);
    e.target.value = null; // Clear value so same file can be uploaded again
  };

  return (
    <header className="toolbar">
      <div className="logo">
        <Code className="logo-icon" size={24} />
        <span>IT Portfolio Builder</span>
      </div>

      <div className="controls">
        {/* Template Selectors */}
        <div className="theme-selector">
          <button
            className={`theme-btn ${template === 'minimalist' ? 'active' : ''}`}
            onClick={() => setTemplate('minimalist')}
            title="Clean monochrome style"
          >
            Minimalist
          </button>
          <button
            className={`theme-btn ${template === 'corporate' ? 'active' : ''}`}
            onClick={() => setTemplate('corporate')}
            title="Elegant Corporate Indigo"
          >
            Corporate
          </button>
          <button
            className={`theme-btn ${template === 'creative' ? 'active' : ''}`}
            onClick={() => setTemplate('creative')}
            title="Apple Academy Creative style"
          >
            Creative
          </button>
        </div>

        {/* Action Controls */}
        <div className="action-buttons">
          <button
            className="btn btn-secondary"
            onClick={onExport}
            title="Simpan perubahan ke berkas JSON lokal"
          >
            <Download className="btn-icon" />
            <span>Simpan Data</span>
          </button>

          <button
            className="btn btn-secondary"
            onClick={handleImportClick}
            title="Muat data portofolio dari JSON"
          >
            <Upload className="btn-icon" />
            <span>Muat Data</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".json"
            className="file-import-input"
          />

          <button
            className="btn btn-secondary"
            onClick={onReset}
            title="Reset data ke bawaan semula"
          >
            <RotateCcw className="btn-icon" />
            <span>Reset</span>
          </button>

          <button
            className="btn-icon-only"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Ganti ke Mode Terang (Aplikasi)" : "Ganti ke Mode Gelap (Aplikasi)"}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="btn btn-primary"
            onClick={onPrint}
            title="Cetak langsung atau simpan sebagai PDF"
          >
            <Printer className="btn-icon" />
            <span>Cetak PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
