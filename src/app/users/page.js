"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";

// export const metadata = {
//   title: "Users",
//   description: "this is my users page",
//   keywords: "users, project",
// };

const Users = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    handleData();
  }, []);

  async function handleData(params) {
    const res = await axios.get("https://fakestoreapi.com/products");
    setData(res.data);
  }
  
  return (
    <div className="p-8">
      <h1>Users Page</h1>
      <br />
      <div className="grid grid-cols-4 gap-4 ">
        {data.map((product, i) => (
          <div key={i} className="bg-slate-700 p-3 flex flex-col gap-2">
            <h4>{product.title}</h4>
            <p>{product.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
