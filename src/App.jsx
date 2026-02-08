import React, { useState } from 'react';
import CryptoJS from 'crypto-js';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Zap, Copy, RefreshCw, Layers } from 'lucide-react';
import './App.css';

function App() {
  const [mode, setMode] = useState('encrypt'); // 'encrypt' | 'decrypt'
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Using a predefined key for this demo. In a real app, user might want to set this.
  const SECRET_KEY = "MY_SUPER_SECRET_PROJECT_KEY";

  const handleConvert = () => {
    if (!input) return;
    setIsLoading(true);

    // Simulate a "processing" delay for the cool effect
    setTimeout(() => {
      try {
        if (mode === 'encrypt') {
          // Encrypt
          const encrypted = CryptoJS.AES.encrypt(input, SECRET_KEY).toString();
          setOutput(encrypted);
        } else {
          // Decrypt
          const bytes = CryptoJS.AES.decrypt(input, SECRET_KEY);
          const originalText = bytes.toString(CryptoJS.enc.Utf8);

          if (!originalText) {
            setOutput('Error: Invalid Hash or Key');
          } else {
            setOutput(originalText);
          }
        }
      } catch (error) {
        console.error(error);
        setOutput('Error: Could not decrypt');
      }
      setIsLoading(false);
    }, 600);
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleMode = (newMode) => {
    if (mode === newMode) return;
    setMode(newMode);
    setInput('');
    setOutput('');
    setCopied(false);
  };

  return (
    <div className={`cyber-container ${mode === 'encrypt' ? 'encrypt-mode' : 'decrypt-mode'}`}>
      {/* Decorative scan line */}
      <div className="scan-line"></div>

      <header className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <motion.div
            animate={{ rotate: mode === 'encrypt' ? 0 : 180 }}
            transition={{ duration: 0.5 }}
          >
            <Layers size={32} color={mode === 'encrypt' ? '#0ff' : '#f0f'} />
          </motion.div>
          <h1 className="title">CYBERCRYPT</h1>
        </div>

        <div className="mode-toggle">
          <button
            className={`toggle-btn ${mode === 'encrypt' ? 'active encrypt' : ''}`}
            onClick={() => toggleMode('encrypt')}
          >
            <Lock size={16} /> Encrypt
          </button>
          <button
            className={`toggle-btn ${mode === 'decrypt' ? 'active decrypt' : ''}`}
            onClick={() => toggleMode('decrypt')}
          >
            <Unlock size={16} /> Decrypt
          </button>
        </div>
      </header>

      <main className="input-group">
        <div className="label">
          <span>{mode === 'encrypt' ? 'ENTER TEXT' : 'ENTER HASHCODE'}</span>
          <span style={{ fontSize: '0.7em', opcode: 0.5 }}>{input.length} CHARS</span>
        </div>

        <motion.textarea
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          key={`input-${mode}`} // Re-mount component on mode change for animation
          className="cyber-textarea"
          placeholder={mode === 'encrypt' ? "Type your secret message here..." : "Paste the encrypted hashcode here..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck="false"
        />

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="action-btn"
          onClick={handleConvert}
          disabled={isLoading || !input}
          style={{ opacity: !input ? 0.6 : 1, cursor: !input ? 'not-allowed' : 'pointer' }}
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              style={{ display: 'inline-block' }}
            >
              <RefreshCw size={20} />
            </motion.div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Zap size={20} />
              {mode === 'encrypt' ? 'CONVERT TO HASH' : 'DECRYPT TO TEXT'}
            </div>
          )}
        </motion.button>

        <div className="label" style={{ marginTop: '1rem' }}>
          <span>{mode === 'encrypt' ? 'GENERATED HASH' : 'DECRYPTED MESSAGE'}</span>
          {output && (
            <button className="copy-btn" onClick={handleCopy} title="Copy to clipboard">
              <motion.div whileTap={{ scale: 0.8 }}>
                <Copy size={18} color={copied ? '#0f0' : '#aaa'} />
              </motion.div>
            </button>
          )}
        </div>

        <motion.textarea
          initial={{ opacity: 0.5 }}
          animate={{ opacity: output ? 1 : 0.5 }}
          className="cyber-textarea"
          readOnly
          value={output}
          placeholder={mode === 'encrypt' ? "Hash will appear here..." : "Message will appear here..."}
          style={{
            color: mode === 'encrypt' ? '#0ff' : '#f0f', // Cyber colors
            borderColor: output ? (mode === 'encrypt' ? 'rgba(0, 255, 255, 0.5)' : 'rgba(255, 0, 255, 0.5)') : '',
            cursor: 'default',
            textShadow: output ? `0 0 8px ${mode === 'encrypt' ? 'rgba(0,255,255,0.4)' : 'rgba(255,0,255,0.4)'}` : 'none'
          }}
        />

        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="status-check visible"
              style={{ justifyContent: 'flex-end' }}
            >
              <span style={{ color: '#0f0', fontWeight: 'bold', textShadow: '0 0 10px rgba(0,255,0,0.5)' }}>✓ COPIED TO CLIPBOARD</span>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
