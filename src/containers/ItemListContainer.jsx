import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "../data/products";

const ItemListContainer = ({ greeting }) => {
  const { categoryId } = useParams(); // 🚀 capturo categoría de la URL
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    // Simulación de fetch con filtro
    const getProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (categoryId) {
          resolve(products.filter((prod) => prod.category === categoryId));
        } else {
          resolve(products);
        }
      }, 500); // simulamos retraso de fetch
    });

    getProducts.then((res) => setFilteredProducts(res));
  }, [categoryId]);

  return (
    <div className="container mt-4">
      <h2>{greeting}</h2>
      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((prod) => (
            <div className="col-md-3 mb-4" key={prod.id}>
              <div className="card h-100 shadow-sm">
                <img 
                  src={prod.image} 
                  className="card-img-top" 
                  alt={prod.name} 
                  style={{ objectFit: "cover", height: "200px" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{prod.name}</h5>
                  <p className="card-text">Categoría: {prod.category}</p>
                  <p className="card-text fw-bold">${prod.price}</p>
                  <button className="btn btn-primary">Ver Detalle</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No hay productos en esta categoría.</p>
        )}
      </div>
    </div>
  );
};

export default ItemListContainer;



