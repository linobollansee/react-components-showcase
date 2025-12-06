// Component using React.Fragment
import { Fragment } from 'react';

export default function FragmentComponent() {
  return (
    <div className="component-card">
      <h3>24. Fragment Component</h3>
      <Fragment>
        <p>First paragraph in fragment</p>
        <p>Second paragraph in fragment</p>
        <p>No extra DOM nodes created!</p>
      </Fragment>
      <>
        <p>Using short syntax</p>
        <p>Also works!</p>
      </>
    </div>
  );
}
