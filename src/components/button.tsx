import React from "react";

type ButtonProps = {
  style: React.CSSProperties;
//   onClick: () => void;
  children: React.ReactNode;
};

export default function Button({ style, children }: ButtonProps) {
  return (
    <button  style={style}>
      {children}
    </button>
  );
}
