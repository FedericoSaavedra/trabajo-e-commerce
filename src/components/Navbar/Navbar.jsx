import "./NavBar.css"
import CartWidget from "../CartWidget/CartWidget"
import { Link } from "react-router-dom"

const NavBar = () => {

  return (
     <header>
      <Link to="/">
        <img className="logo" src="/img/shopmaster-logo2.png" alt="Logo de la tienda" />
      </Link>
        <nav>
          <ul>
            <li>
              <Link to="/categoria/indumentaria">Indumentaria</Link>
            </li>
            <li>
              <Link to="/categoria/calzados">Calzados</Link>
            </li>
            <li>
              <Link to="/categoria/accesorios">Accesorios</Link>
            </li>
          </ul>
        </nav>
   
      <CartWidget/>
     </header>     
     )
}

export default NavBar
