// Component with useReducer
import { useReducer } from 'react';

const initialState = { count: 0, step: 1 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + state.step };
    case 'decrement':
      return { ...state, count: state.count - state.step };
    case 'reset':
      return initialState;
    case 'setStep':
      return { ...state, step: action.payload };
    default:
      return state;
  }
}

export default function ReducerComponent() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="component-card">
      <h3>14. useReducer Component</h3>
      <p>Count: {state.count}</p>
      <p>Step: {state.step}</p>
      <div>
        <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
        <button onClick={() => dispatch({ type: 'increment' })}>+</button>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>
      <input
        type="number"
        value={state.step}
        onChange={(e) => dispatch({ type: 'setStep', payload: Number(e.target.value) })}
        style={{ width: '60px', marginTop: '10px' }}
      />
    </div>
  );
}
