import React from 'react';
import ChatWidget from './components/ChatWidget/ChatWidget';
import './App.css';

function App() {
  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, sans-serif' }}>
      <h1>Cuure Health</h1>
      <p style={{ color: '#64748b', marginTop: '8px' }}>Your AI-powered healthcare assistant is in the bottom right.</p>
      
      {/* Drop-in widget */}
      <ChatWidget />
    </div>
  );
}

export default App;
