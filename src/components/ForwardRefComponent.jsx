// Component with forwardRef
import { forwardRef, useRef } from 'react';

const FancyInput = forwardRef((props, ref) => (
  <input
    ref={ref}
    type="text"
    placeholder="Forwarded ref input"
    style={{
      padding: '8px',
      border: '2px solid #4CAF50',
      borderRadius: '4px'
    }}
    {...props}
  />
));

FancyInput.displayName = 'FancyInput';

export default function ForwardRefComponent() {
  const inputRef = useRef(null);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  return (
    <div className="component-card">
      <h3>17. forwardRef Component</h3>
      <FancyInput ref={inputRef} />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}
