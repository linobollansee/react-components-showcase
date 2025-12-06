// Component that can throw errors
import { useState } from 'react';

export default function BuggyComponent() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('This is a deliberate error!');
  }

  return (
    <div className="component-card">
      <h3>19. Error Boundary Test</h3>
      <p>This component can throw an error</p>
      <button onClick={() => setShouldThrow(true)}>
        Throw Error
      </button>
    </div>
  );
}
