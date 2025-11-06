import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div 
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        flexDirection: "column"
      }}
    >
      <h1>Counter: {count}</h1>

      <div style={{ marginTop: 20 }}>
        <button onClick={() => setCount(count + 1)}>
          Increase
        </button>

        <button 
          onClick={() => setCount(count - 1)} 
          style={{ marginLeft: 10 }}
        >
          Decrease
        </button>
      </div>
    </div>
  );
}
