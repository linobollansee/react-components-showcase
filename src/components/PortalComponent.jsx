// Component with Portal
import { useState } from 'react';
import { createPortal } from 'react-dom';

export default function PortalComponent() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="component-card">
      <h3>20. Portal Component</h3>
      <button onClick={() => setShowModal(true)}>Open Modal</button>
      
      {showModal && createPortal(
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            <h3>Modal via Portal</h3>
            <p>This is rendered outside the component hierarchy!</p>
            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
