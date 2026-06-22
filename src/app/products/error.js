"use client";

import React, { useEffect } from "react";

const ErrorProducts = ({ error }) => {
  useEffect(() => {
    console.log(error);
  }, []);
  return <div className="p-5 text-red-500 text-2xl">{error.message}</div>;
};

export default ErrorProducts;
