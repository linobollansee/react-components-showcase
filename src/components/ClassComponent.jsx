// LEGACY: Class components are considered legacy in modern React.
// Function components with hooks are now the recommended approach.
// Class Component
import { Component } from 'react';

export default class ClassComponent extends Component {
  render() {
    return (
      <div className="component-card">
        <h3>2. Class Component</h3>
        <p>A traditional class-based component</p>
      </div>
    );
  }
}
