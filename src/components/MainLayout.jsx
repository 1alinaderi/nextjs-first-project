"use client";

import { MyContext } from "@/context/context";
import React, { useState } from "react";

const MainLayout = ({ children }) => {
  const [data, setData] = useState(0);
  return (
    <MyContext.Provider value={{ data, setData }}>
      {children}
    </MyContext.Provider>
  );
};

export default MainLayout;
