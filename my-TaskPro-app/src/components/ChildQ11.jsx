import { useState } from "react";

// Child Component
function Child({ count, onIncrement }) {
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={onIncrement}>+1</button>
    </div>
  );
}

// Parent Component
function ChildQ11() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p
        style={{
          background: "#fff3cd",
          padding: "10px",
          borderRadius: "5px",
        }}
      >
        <strong>Bug:</strong> Never write{" "}
        <code>props.count = props.count + 1</code>.
        <br />
        Props are <strong>read-only</strong>. The parent should manage the
        state and pass an update function to the child.
      </p>

      <Child
        count={count}
        onIncrement={() => setCount((prev) => prev + 1)}
      />
    </div>
  );
}

export default ChildQ11;