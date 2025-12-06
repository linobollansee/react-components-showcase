// Memoized Component with React.memo
import { memo } from 'react';

const ExpensiveComponent = memo(({ value }) => {
  console.log('ExpensiveComponent rendered');
  return <p>Memoized value: {value}</p>;
});

ExpensiveComponent.displayName = 'ExpensiveComponent';

export default ExpensiveComponent;
