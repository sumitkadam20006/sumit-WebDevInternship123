// ChildQ10.jsx

function ChildButton({ onButtonClick }) {
  return (
    <button onClick={onButtonClick}>
      Click Me
    </button>
  );
}

function ChildQ10() {
  const handleClick = () => {
    console.log("Button was clicked! (from parent)");
  };

  return (
    <div>
      <ChildButton onButtonClick={handleClick} />
      <p>Check the browser console when you click the button.</p>
    </div>
  );
}

export default ChildQ10;