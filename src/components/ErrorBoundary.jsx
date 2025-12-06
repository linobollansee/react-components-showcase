// NOTE: Error Boundaries currently REQUIRE class components.
// There is no hook-based alternative yet (as of React 18).
// Error Boundary Component
import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.log('Error caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="component-card" style={{ border: '2px solid red' }}>
          <h3>19. Error Boundary</h3>
          <p style={{ color: 'red' }}>Something went wrong!</p>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            Reset
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
