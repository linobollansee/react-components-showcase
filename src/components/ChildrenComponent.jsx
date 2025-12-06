// Component with Children
export default function ChildrenComponent({ children }) {
  return (
    <div className="component-card">
      <h3>7. Children Component</h3>
      <div style={{ border: '2px dashed #666', padding: '10px', marginTop: '10px' }}>
        {children}
      </div>
    </div>
  );
}
