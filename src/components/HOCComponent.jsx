// Higher Order Component
import { useState } from 'react';

// HOC that adds loading functionality
function withLoading(WrappedComponent) {
  return function WithLoadingComponent(props) {
    const [isLoading, setIsLoading] = useState(false);

    const simulateLoad = () => {
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 2000);
    };

    if (isLoading) {
      return <div>Loading...</div>;
    }

    return <WrappedComponent {...props} onLoad={simulateLoad} />;
  };
}

function DataComponent({ onLoad }) {
  return (
    <div>
      <p>Data loaded successfully!</p>
      <button onClick={onLoad}>Reload</button>
    </div>
  );
}

const DataWithLoading = withLoading(DataComponent);

export default function HOCComponent() {
  return (
    <div className="component-card">
      <h3>21. Higher Order Component</h3>
      <DataWithLoading />
    </div>
  );
}
