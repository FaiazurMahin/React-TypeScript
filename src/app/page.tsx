import Button from "@/components/button";
import React from "react";

export default function page() {
  // const onClick = () => {};
  return (
    <div>
      <Button
        // onClick={onClick}
        style={{
          backgroundColor: "blue",
          color: "grey",
          padding: "5px",
          margin: "5px",
        }}
      ><span>Click Me</span></Button>
    </div>
  );
}
