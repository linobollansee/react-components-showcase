// Render Props Component
import { useState } from 'react';

function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setPosition({
      x: e.clientX,
      y: e.clientY
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{
        border: '1px solid #ccc',
        padding: '20px',
        minHeight: '100px'
      }}
    >
      {render(position)}
    </div>
  );
}

export default function RenderPropsComponent() {
  return (
    <div className="component-card">
      <h3>22. Render Props Component</h3>
      <MouseTracker
        render={({ x, y }) => (
          <div>
            <p>Move your mouse here!</p>
            <p>Mouse position: ({x}, {y})</p>
          </div>
        )}
      />
    </div>
  );
}
