export default function PageLayout({ title, children }) {
  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        {title}
      </h2>
      {children}
    </div>
  );
}
