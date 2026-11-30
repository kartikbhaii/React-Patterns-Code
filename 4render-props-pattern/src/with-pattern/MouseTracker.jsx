import React, { useState } from "react";

const MouseTracker = ({ render }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseMove(e) {
    setPos({
      x: e.clientX,
      y: e.clientY,
    });
  }

  return (
    <div
      style={{
        border: "2px solid lightgrey",
        height: "300px",
        marginTop: "20px",
      }}
      onMouseMove={handleMouseMove}
    >
      {render(pos)}
    </div>
  );
};

export default MouseTracker;
