// Component using Custom Hook
import { useState, useEffect } from 'react';

// Custom Hook
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

export default function CustomHookComponent() {
  const { width, height } = useWindowSize();

  return (
    <div className="component-card">
      <h3>16. Custom Hook Component</h3>
      <p>Window width: {width}px</p>
      <p>Window height: {height}px</p>
      <p>Resize the window to see changes!</p>
    </div>
  );
}
