// Container for Memoized Component
import { useState } from 'react';
import MemoComponent from './MemoComponent';

export default function MemoContainer() {
  const [memoValue, setMemoValue] = useState('Initial');
  const [otherValue, setOtherValue] = useState(0);

  return (
    <div className="component-card">
      <h3>11. Memoized Component</h3>
      <MemoComponent value={memoValue} />
      <input
        type="text"
        value={memoValue}
        onChange={(e) => setMemoValue(e.target.value)}
        placeholder="Change memoized value"
      />
      <div>
        <p>Other value: {otherValue}</p>
        <button onClick={() => setOtherValue(otherValue + 1)}>
          Increment Other (memo won't re-render)
        </button>
      </div>
    </div>
  );
}
