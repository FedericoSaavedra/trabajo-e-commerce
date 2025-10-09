import { BrowserRouter, Route, Routes } from "react-router-dom"
import "./App.css"
import ItemDetailContainer from "./components/containers/ItemDetailContainer/ItemDetailContainer"
import ItemListContainer from "./components/containers/ItemListContainer/ItemListContainer"
import NavBar from "./components/NavBar/NavBar"
import { CarritoProvider } from "./Context/CarritoContext"
import Cart from "./components/Cart/Cart"
import Checkout from "./components/Chekout/Checkout"
import "bootstrap/dist/css/bootstrap.min.css"
import { ToastContainer } from "react-toastify"


const App = () => { 


  return (
<>
   <BrowserRouter>
   <CarritoProvider>
    <NavBar/>
     <Routes>
      <Route path="/" element={<ItemListContainer/>}/>
      <Route path="/categoria/:categoriaId" element={<ItemListContainer/>}/>
      <Route path="/item/:itemId" element={<ItemDetailContainer/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path= "/checkout" element={<Checkout/>}/>
     </Routes>
     
    </CarritoProvider>
    <ToastContainer/>
   </BrowserRouter>

</>
  )
}

export default App
