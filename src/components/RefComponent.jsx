// Component with useRef
import { useRef, useState } from 'react';

export default function RefComponent() {
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  const [, forceUpdate] = useState();

  renderCount.current += 1;

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div className="component-card">
      <h3>15. useRef Component</h3>
      <p>Render count: {renderCount.current}</p>
      <input ref={inputRef} type="text" placeholder="Click button to focus" />
      <button onClick={focusInput}>Focus Input</button>
      <button onClick={() => forceUpdate({})}>Force Re-render</button>
    </div>
  );
}
