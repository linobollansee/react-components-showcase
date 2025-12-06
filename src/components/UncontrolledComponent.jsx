// Uncontrolled Component (using refs)
import { useRef, useState } from 'react';

export default function UncontrolledComponent() {
  const inputRef = useRef(null);
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setValue(inputRef.current.value);
  };

  return (
    <div className="component-card">
      <h3>5. Uncontrolled Component</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          ref={inputRef}
          placeholder="Uncontrolled input..."
        />
        <button type="submit">Get Value</button>
      </form>
      {value && <p>Value: {value}</p>}
    </div>
  );
}
