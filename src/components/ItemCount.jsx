import React, { useState } from "react";

const ItemCount = () => {
  const [count, setCount] = useState(1);

  return (
    <div style={{ marginTop: "10px" }}>
      <button onClick={() => setCount(count - 1)} disabled={count <= 1}>-</button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button style={{ marginLeft: "10px" }}>Agregar al carrito</button>
    </div>
  );
};

export default ItemCount;

