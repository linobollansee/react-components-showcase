// Component with Props
export default function PropsComponent({ title, description, count }) {
  return (
    <div className="component-card">
      <h3>6. Props Component</h3>
      <p><strong>Title:</strong> {title}</p>
      <p><strong>Description:</strong> {description}</p>
      <p><strong>Count:</strong> {count}</p>
    </div>
  );
}
