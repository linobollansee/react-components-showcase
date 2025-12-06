// Controlled Component (Forms)
import { useState } from 'react';

export default function ControlledComponent() {
  const [inputValue, setInputValue] = useState('');
  const [submitted, setSubmitted] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(inputValue);
  };

  return (
    <div className="component-card">
      <h3>4. Controlled Component</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type something..."
        />
        <button type="submit">Submit</button>
      </form>
      {submitted && <p>You submitted: {submitted}</p>}
    </div>
  );
}
