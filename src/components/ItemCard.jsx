import React from "react";
import "../index.css"; 

const ItemCard = ({ product }) => {
  return (
    <div className="item-card">
      <img 
        src={product.image} 
        alt={product.name} 
        className="item-card-image" 
      />
      <h3 className="item-card-name">{product.name}</h3>
      <p className="item-card-category">{product.category}</p>
      <p className="item-card-price">${product.price}</p>
    </div>
  );
};

export default ItemCard;
