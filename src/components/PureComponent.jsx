// LEGACY: PureComponent is considered legacy in modern React.
// Use React.memo() with function components instead.
// PureComponent
import { PureComponent } from 'react';

export default class PureComponentExample extends PureComponent {
  render() {
    console.log('PureComponent rendered');
    const { count } = this.props;
    
    return (
      <div>
        <p>Count: {count}</p>
        <p>This component only re-renders when props change</p>
      </div>
    );
  }
}
