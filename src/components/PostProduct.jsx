"use client";

import { MyContext } from "@/context/context";
import axios from "axios";
import React, { useContext } from "react";

const PostProduct = () => {
  const { data, setData } = useContext(MyContext);

  console.log(data);

  async function handlePost() {
    // await axios.post("https://fakestoreapi.com/products", {
    //   data: {
    //     id: 0,
    //     title: "string",
    //     price: 0.1,
    //     description: "string",
    //     category: "string",
    //     image: "http://example.com",
    //   },
    // });

    setData(data + 1);
  }
  return (
    <button className="bg-red-500 p-2 rounded-2xl" onClick={() => handlePost()}>
      Post Product {data}
    </button>
  );
};

export default PostProduct;
