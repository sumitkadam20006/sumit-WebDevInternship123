// BadgeQ12.jsx

function Badge({ text = "New" }) {
  return (
    <span
      style={{
        background: "#28a745",
        color: "white",
        padding: "5px 10px",
        borderRadius: "5px",
        margin: "5px",
        display: "inline-block",
      }}
    >
      {text}
    </span>
  );
}

function BadgeQ12() {
  return (
    <div>
      <h2>Q12: Badge with Default Props</h2>

      <Badge text="Sale" />
      <Badge text="Hot" />
      <Badge />
    </div>
  );
}

export default BadgeQ12;