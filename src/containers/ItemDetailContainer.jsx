import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";

const ItemDetailContainer = () => {
  const { itemId } = useParams(); // 🚀 capturo el id de la URL
  const [product, setProduct] = useState(null);

  useEffect(() => {
    // Simulación de fetch con Promesa
    const getProduct = new Promise((resolve) => {
      setTimeout(() => {
        const found = products.find((p) => p.id === parseInt(itemId));
        resolve(found);
      }, 500);
    });

    getProduct.then((res) => setProduct(res));
  }, [itemId]);

  if (!product) {
    return <p className="text-center mt-4">Cargando producto...</p>;
  }

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-6">
          <img 
            src={product.image} 
            alt={product.name} 
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </div>
        <div className="col-md-6">
          <h2>{product.name}</h2>
          <p className="text-muted">Categoría: {product.category}</p>
          <h3 className="fw-bold">${product.price}</h3>
          <p>Lorem ipsum dolor sit amet, este es un detalle de producto que luego podés reemplazar con más info real.</p>
          
          <div className="d-flex align-items-center mt-3">
            <button className="btn btn-outline-secondary me-2">-</button>
            <span className="mx-2">1</span>
            <button className="btn btn-outline-secondary me-3">+</button>
            <button className="btn btn-primary">Agregar al carrito</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailContainer;



