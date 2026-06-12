export default function Card({ titulo, children }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "12px",
        borderRadius: "8px",
        marginBottom: "12px"
      }}
    >
      <h3>{titulo}</h3>
      <div>{children}</div>
    </div>
  );
}
