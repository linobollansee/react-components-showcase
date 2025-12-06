// Conditional Rendering Component
import { useState } from 'react';

export default function ConditionalComponent() {
  const [isVisible, setIsVisible] = useState(true);
  const [mode, setMode] = useState('light');

  return (
    <div className="component-card">
      <h3>8. Conditional Rendering</h3>
      <button onClick={() => setIsVisible(!isVisible)}>
        Toggle Visibility
      </button>
      {isVisible && <p>This content is visible!</p>}
      
      <button onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>
        Toggle Mode
      </button>
      <p>Current mode: {mode === 'light' ? '☀️ Light' : '🌙 Dark'}</p>
    </div>
  );
}
