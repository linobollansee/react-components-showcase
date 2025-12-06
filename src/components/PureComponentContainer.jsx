// Container for PureComponent
import { useState } from 'react';
import PureComponentExample from './PureComponent';

export default function PureComponentContainer() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  return (
    <div className="component-card">
      <h3>25. PureComponent</h3>
      <PureComponentExample count={count} />
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <p>Other state: {other}</p>
      <button onClick={() => setOther(other + 1)}>
        Change Other (PureComponent won't re-render)
      </button>
    </div>
  );
}
