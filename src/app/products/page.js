import PostProduct from "@/components/PostProduct";
import React from "react";

const ProductsPage = async () => {
  const res = await fetch("https://fakestoreapi.com/products", {
    next: { revalidate: 60 },
  });

  const data = await res.json();


  return (
    <div className="p-8">
      <h1>ProductsPage</h1>
      <br />
      <PostProduct />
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

export default ProductsPage;
