// Stateful Component with useState
import { useState } from 'react';

export default function StatefulComponent() {
  const [count, setCount] = useState(0);

  return (
    <div className="component-card">
      <h3>3. Stateful Component</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}
