import React, { useState, useEffect, useRef } from 'react';

export default function InteractiveTerminal({ personalData, projectsData }) {
  const [history, setHistory] = useState([
    { type: 'output', text: 'Initializing Dzaky-OS [v1.0.0]...' },
    { type: 'output', text: 'Core network initialized. Connection secure.' },
    { type: 'output', text: "Type 'help' or click the buttons below to run commands." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const bodyRef = useRef(null);

  // Auto scroll to bottom of terminal
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (commandStr) => {
    const trimmed = commandStr.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { type: 'input', text: `guest@dzaky-os:~$ ${commandStr}` }];

    switch (trimmed) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: (
            <div>
              <p style={{ color: '#00f2fe', fontWeight: 'bold' }}>Available Commands:</p>
              <p>  <span style={{ color: '#8b5cf6' }}>about</span>    - Display profile bio & summary</p>
              <p>  <span style={{ color: '#8b5cf6' }}>skills</span>   - List core technology stack & competencies</p>
              <p>  <span style={{ color: '#8b5cf6' }}>projects</span> - Show key project registry</p>
              <p>  <span style={{ color: '#8b5cf6' }}>iot</span>      - Detail hardware & IoT telemetry work</p>
              <p>  <span style={{ color: '#8b5cf6' }}>clear</span>    - Clear console screen history</p>
              <p>  <span style={{ color: '#8b5cf6' }}>exit</span>     - Switch view to A4 Resume Builder</p>
            </div>
          )
        });
        break;
      case 'about':
        newHistory.push({
          type: 'output',
          text: (
            <div>
              <p style={{ color: '#00f2fe', fontWeight: 'bold' }}>Bio-Data Protocol:</p>
              <p>Name: {personalData.name}</p>
              <p>Title: {personalData.title}</p>
              <p>Profile: Saya adalah software engineer yang membangun produk digital end-to-end (Web, Mobile, AI, IoT).</p>
              <p>Goal: Masuk ke Apple Developer Academy untuk memperdalam product development, user experience, dan ekosistem Apple.</p>
            </div>
          )
        });
        break;
      case 'skills':
        newHistory.push({
          type: 'output',
          text: (
            <div>
              <p style={{ color: '#00f2fe', fontWeight: 'bold' }}>Core Skill Matrix:</p>
              <p>  [Mobile Apps]     Flutter, Android (Java/Kotlin) [Expertise: High]</p>
              <p>  [Web Frontend]    React, Next.js, JavaScript/TypeScript [Expertise: Pro]</p>
              <p>  [Backend Engine]  Laravel (PHP), Django (Python), Django REST [Expertise: High]</p>
              <p>  [Cloud/System]    Firebase (Auth & Realtime), MySQL, SQLite [Expertise: Med]</p>
              <p>  [IoT Telemetry]   ESP32 development, C++, Sensor interfacing [Expertise: Enthusiast]</p>
            </div>
          )
        });
        break;
      case 'projects':
        newHistory.push({
          type: 'output',
          text: (
            <div>
              <p style={{ color: '#00f2fe', fontWeight: 'bold' }}>Active Project Modules:</p>
              {projectsData.slice(0, 5).map((p, idx) => (
                <p key={idx}>
                  • <span style={{ color: '#8b5cf6', fontWeight: 'bold' }}>{p.name}</span> ({p.type})
                  <br />
                  &nbsp;&nbsp;{p.overview}
                </p>
              ))}
              <p style={{ color: '#64748b' }}>Type 'iot' for detailed hardware & automated sensor dashboard work.</p>
            </div>
          )
        });
        break;
      case 'iot':
        newHistory.push({
          type: 'output',
          text: (
            <div>
              <p style={{ color: '#00f2fe', fontWeight: 'bold' }}>IoT & AI Integrations:</p>
              <p>• Smart Home Monitoring:</p>
              <p>&nbsp;&nbsp;- Interfaced DHT22 (temp/humidity) & MQ2 (gas) sensors with ESP32.</p>
              <p>&nbsp;&nbsp;- Programmed firmware in C++ using Arduino IDE/PlatformIO.</p>
              <p>&nbsp;&nbsp;- Built REST APIs in PHP for telemetry ingestion.</p>
              <p>&nbsp;&nbsp;- Rendered telemetry in Flutter mobile application.</p>
              <p>• AI Backend:</p>
              <p>&nbsp;&nbsp;- Engineered server logic using Python & API integrations.</p>
            </div>
          )
        });
        break;
      case 'clear':
        setHistory([]);
        setInputValue('');
        return;
      case 'exit':
        newHistory.push({ type: 'output', text: 'Initiating switch to CV Builder mode...' });
        // We'll let the parent handle this view change. We can simulate it.
        setTimeout(() => {
          const btn = document.getElementById('switch-builder-trigger');
          if (btn) btn.click();
        }, 800);
        break;
      default:
        newHistory.push({
          type: 'error',
          text: `Command not found: '${trimmed}'. Type 'help' to see available commands.`
        });
    }

    setHistory(newHistory);
    setInputValue('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputValue);
    }
  };

  return (
    <div className="terminal-card">
      <div className="terminal-header">
        <div className="terminal-dots">
          <div className="terminal-dot terminal-dot-red"></div>
          <div className="terminal-dot terminal-dot-yellow"></div>
          <div className="terminal-dot terminal-dot-green"></div>
        </div>
        <div className="terminal-title">IT-Science Core Console</div>
        <div className="terminal-badge">LIVE</div>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        {history.map((line, index) => (
          <div
            key={index}
            className={`terminal-line ${line.type === 'error' ? 'error' : ''}`}
            style={{
              color: line.type === 'input' ? '#f1f5f9' : line.type === 'error' ? '#ef4444' : '#10b981'
            }}
          >
            {line.text}
          </div>
        ))}
        <div className="terminal-input-container">
          <span className="terminal-prompt">guest@dzaky-os:~$</span>
          <input
            type="text"
            className="terminal-input-field"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type command here..."
            autoFocus
          />
        </div>
      </div>
      <div className="terminal-actions">
        <button className="terminal-quick-btn" onClick={() => executeCommand('help')}>help</button>
        <button className="terminal-quick-btn" onClick={() => executeCommand('about')}>about</button>
        <button className="terminal-quick-btn" onClick={() => executeCommand('skills')}>skills</button>
        <button className="terminal-quick-btn" onClick={() => executeCommand('projects')}>projects</button>
        <button className="terminal-quick-btn" onClick={() => executeCommand('iot')}>iot</button>
        <button className="terminal-quick-btn" onClick={() => executeCommand('clear')}>clear</button>
      </div>
    </div>
  );
}
