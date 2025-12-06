// Component with useCallback
import { useState, useCallback, memo } from 'react';

const Button = memo(({ onClick, children }) => {
  console.log('Button rendered:', children);
  return <button onClick={onClick}>{children}</button>;
});

Button.displayName = 'Button';

export default function CallbackComponent() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div className="component-card">
      <h3>12. useCallback Component</h3>
      <p>Count: {count}</p>
      <Button onClick={increment}>Increment (memoized callback)</Button>
      <p>Other: {other}</p>
      <button onClick={() => setOther(other + 1)}>Change Other</button>
    </div>
  );
}
