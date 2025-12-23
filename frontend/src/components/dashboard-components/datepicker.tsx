import React from "react";

export const InvisibleInput = React.forwardRef(
  ({ value, onClick, onChange }, ref) => (
    <input
      ref={ref}
      value={value}
      onClick={onClick}
      onChange={onChange}
      style={{
        opacity: 0,
        width: 0,
        height: 0,
        position: "absolute",
        pointerEvents: "none",
      }}
    />
  )
);
