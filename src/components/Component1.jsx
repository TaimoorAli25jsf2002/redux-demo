import React from "react";
import { useSelector } from "react-redux";

const Component1 = () => {
  // ✅ Read the value from Redux store
  const count = useSelector((state) => state.counter.value);

  return (
    <div>
      <h2>Component1 (Count: {count})</h2>
    </div>
  );
};

export default Component1;
