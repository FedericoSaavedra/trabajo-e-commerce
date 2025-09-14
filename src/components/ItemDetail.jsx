import React from "react";
import ItemCount from "./ItemCount";

const ItemDetail = ({ product }) => {
  if (!product) return <p>Producto no encontrado</p>;

  return (
    <div className="item-detail">
      <img src={product.image} alt={product.name} style={{ width: "300px", height: "300px" }} />
      <h2>{product.name}</h2>
      <p>{product.category}</p>
      <p>${product.price}</p>
      <ItemCount />
    </div>
  );
};

export default ItemDetail;

