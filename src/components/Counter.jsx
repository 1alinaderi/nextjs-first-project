"use client";

import React, { useState } from "react";

const Counter = ({ children }) => {
  const [number, setNumber] = useState(0);

  return (
    <div>
      Number is {number} <br />{" "}
      <button onClick={() => setNumber(number + 1)} className="bg-blue-500 p-2">
        Add
      </button>
      {children}
    </div>
  );
};

export default Counter;
