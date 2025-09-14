import React from "react";
import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">ShopMaster</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/category/calzado">Calzado</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/category/indumentaria">Indumentaria</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/category/accesorios">Accesorios</Link>
            </li>
          </ul>
          <CartWidget />
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
