import { notFound } from "next/navigation";
import React from "react";

const ProductsDetailsPage = async (props) => {
  const params = await props.params

  if (params.id == 20) {
    return notFound()
  }

  return <div>ProductsDetailsPage with id {params.id}</div>;
};

export default ProductsDetailsPage;
