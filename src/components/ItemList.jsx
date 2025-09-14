import React, { useState } from "react";
import ItemCard from "./ItemCard";
import { products } from "../data/products";

const ItemList = () => {
  const [filter, setFilter] = useState("todos"); // Estado para la categoría

  // Filtrar productos según categoría
  const filteredProducts = 
    filter === "todos" 
      ? products 
      : products.filter(product => product.category === filter);

  return (
    <div>
      {/* Dropdown de categorías */}
      <select 
        value={filter} 
        onChange={(e) => setFilter(e.target.value)}
        style={{ margin: "20px", padding: "5px" }}
      >
        <option value="todos">Todos</option>
        <option value="calzado">Calzado</option>
        <option value="indumentaria">Indumentaria</option>
        <option value="accesorios">Accesorios</option>
      </select>

      {/* Lista de productos */}
      {filteredProducts.length === 0 ? (
        <p>No hay productos para mostrar.</p>
      ) : (
        <div className="item-list">
          {filteredProducts.map((product) => (
            <ItemCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ItemList;

