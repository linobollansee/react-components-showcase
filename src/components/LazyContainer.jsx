// Container for Lazy Component
import { lazy, Suspense, useState } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));

export default function LazyContainer() {
  const [show, setShow] = useState(false);

  return (
    <div className="component-card">
      <h3>18. Lazy Loading Container</h3>
      <button onClick={() => setShow(!show)}>
        {show ? 'Hide' : 'Load'} Lazy Component
      </button>
      {show && (
        <Suspense fallback={<div>Loading component...</div>}>
          <LazyComponent />
        </Suspense>
      )}
    </div>
  );
}
