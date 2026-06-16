import { useState, useEffect,useMemo } from 'react';
import JsonEditor from './components/JsonEditor';
import { getInitialTheme, saveTheme } from "./components/mode.js"
import { placeholder } from '@uiw/react-codemirror';
import { formatJsonInput, minifyJsonInput, validateJsonInput } from './utils/jsonHelpers.js';

const initialJson = JSON.stringify({
  "Name": "Rahul Kumar Upadhyay",
  "Email": "upadhyayrahul21642@gmail.com"
}, null, 2);

const App = () => {

  const [inputJson, setInputJson] = useState(initialJson);
  const [theme, setTheme] = useState(getInitialTheme);
  const [copied, setcopied]=useState(false);

  const [ActiveTool, setActiveTool]=useState(null);
  const [validJson , SetValidJson]=useState(true);

    useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');
  const isDark = theme === 'dark';

  const jsonStatus = useMemo(() => {
  if (!inputJson.trim()) return { valid: null, message: 'No input' };
  try {
    JSON.parse(inputJson);
    return { valid: true, message: 'Valid JSON' };
  } catch (e) {
    return { valid: false, message: `${e.message}` };
  }
}, [inputJson]);






  const handleMinify=()=>{
    try {
      const result=minifyJsonInput(inputJson);
      setInputJson(result.minifiedJson);
    }
    catch(err){

    }
  }

  const handleFormat=()=>{
    try{
      const result=formatJsonInput(inputJson);
      setInputJson(result.formattedJson);
    }
    catch(err){

    }
  }

  const handleCopy=()=>{
    try{
      navigator.clipboard.writeText(inputJson);
      setcopied(true);
      setTimeout(()=>setcopied(false),1000);
    }
    catch(err){

    }
  }


  const handleToolClick=(tool)=>{
    setActiveTool(tool);
     if(tool==='format') handleFormat();
     else if(tool==='minify') handleMinify();
     else if(tool==='copy') handleCopy();
     else handleValidate();
     

  }

    const handleDownload = () => {
    const blob = new Blob([inputJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.json';
    a.click();
    URL.revokeObjectURL(url);
  };
     
   return (
    <div className="editor-page">
      <header className="editor-header">
        <div className="editor-logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="1" y="1" width="26" height="26" rx="7" fill="rgba(56,139,255,0.12)" stroke="rgba(56,139,255,0.3)" strokeWidth="1"/>
            <path d="M8 10l4 4-4 4M14 18h6" stroke="#388bff" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span><span>JSON</span> Editor</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button className="btn-theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
           <a
            className="btn-heroes "
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{fontWeight:1000}}>
              Built for Digital heroes
            </a>
       </div>
      </header>

      <div className="editor-toolbar">
        <span className="toolbar-label">Editor</span>
        <div className="toolbar-actions">
         <button
            className={`btn-tool ${ActiveTool === 'format' ? 'primary' : ''}`}
            onClick={() => handleToolClick('format')}
          >Format</button>

          <button
            className={`btn-tool ${ActiveTool === 'minify' ? 'primary' : ''}`}
            onClick={() => handleToolClick('minify')}
          >Minify</button>

          <button
            className={`btn-tool ${ActiveTool === 'copy' ? 'primary' : ''}`}
            onClick={() => handleToolClick('copy')}
          >{copied ? 'Copied ✓' : 'Copy'}</button>

          <button
          className={`btn-tool ${ActiveTool === 'download' ? 'primary' : ''}`}
          onClick={() => { handleDownload(); setActiveTool('download'); }}
        >Download ↓</button>

         
        </div>
      </div>

      <div className="editor-frame">
        <div className="editor-topbar">
          <div className="traffic-dot" style={{ background: '#e74c3c' }} />
          <div className="traffic-dot" style={{ background: '#f39c12' }} />
          <div className="traffic-dot" style={{ background: '#27ae60' }} />
          <span className="editor-encoding">JSON · UTF-8</span>
        </div>
          <JsonEditor
          value={inputJson}
          onChange={setInputJson}
          theme={theme}
        />
      </div>

      <div className="editor-statusbar">
      <div className={`status-valid ${jsonStatus.valid === false ? 'status-error' : ''}`}>
        {jsonStatus.valid === true && '✓ Valid JSON'}
        {jsonStatus.valid === false && '✗ Invalid JSON'}
        {jsonStatus.valid === null && 'No Input'}
      </div>
      <div className="status-hint" style={{color:"white"}}>Paste or type JSON & format and validate</div>
     </div>

      <footer className="editor-footer">
        <div className="footer-contact">
          <span className="footer-contact-label">Contact</span>
          <span className="footer-contact-name">Rahul Kumar Upadhyay</span>
          <a className="footer-contact-email" href="mailto:upadhyayrahul21642@gmail.com">
            upadhyayrahul21642@gmail.com
          </a>
        </div>
        <div className="footer-built">
          Built with <strong><a href="https://rku21.me" target='__blank'>rku21</a></strong>
        </div>
      </footer>
    </div>
  );
};

export default App;