"use client";

import Link from "next/link";
import React, { useState } from "react";

const LayoutStatic = ({ children }) => {
  const [data, setData] = useState(0);
  return (
    <div>
      <h2 className="text-4xl">Static Page {data}</h2>

      <button
        onClick={() => setData(data + 1)}
        className="bg-amber-500 p-3 rounded-lg"
      >
        Add
      </button>
      <br />
      <Link className="m-2 text-blue-300" href="/about">About</Link>
      <Link className="m-2 text-blue-300" href="/contact">Contact</Link>
      <Link className="m-2 text-blue-300" href="/faq">Faq</Link>
      {children}
    </div>
  );
};

export default LayoutStatic;
