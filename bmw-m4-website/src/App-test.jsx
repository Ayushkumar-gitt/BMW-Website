import React from 'react';

function App() {
  return (
    <div style={{ 
      backgroundColor: '#1C69D4', 
      color: 'white', 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '2rem',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '20px' }}>✓ React is Working!</h1>
        <p>If you see this, React is rendering successfully.</p>
        <p style={{ marginTop: '20px', fontSize: '1.2rem' }}>The blank screen was likely due to a component error.</p>
      </div>
    </div>
  );
}

export default App;
