// Context Consumer Component
import { useContext } from 'react';
import { ThemeContext } from './ContextProvider';

export default function ContextConsumer() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="component-card" style={{
      background: theme === 'light' ? '#fff' : '#333',
      color: theme === 'light' ? '#000' : '#fff'
    }}>
      <h3>13. Context Consumer</h3>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}
