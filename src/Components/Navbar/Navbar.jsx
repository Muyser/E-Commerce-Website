import "./Navbar.css"
import logo from "../assets/logo.png"
import cart_icon from "../assets/cart_icon.png"
import { useContext, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ShopContext } from "../../Context/ShopContext"
import nav_dropdown from "../assets/nav_dropdown.png"

function Navbar() {
  const [menu, SetMenu] = useState("shop")
  const { getTotalCartItems } = useContext(ShopContext)
  const menuRef = useRef()

  const dropDown_Toggle = (e) => {
    menuRef.current.classList.toggle("nav-menu-visible")
    e.target.classList.toggle("open")
  }
  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="" />
        <p>SHOPPER</p>
      </div>
      <img className="nav-drop-down" onClick={dropDown_Toggle} src={nav_dropdown} alt="" />
      <ul ref={menuRef} className="nav-menu">
        <li onClick={() => SetMenu("shop")}><Link style={{textDecoration: "none", color: "black"}} to="/">Shop</Link>{menu==="shop"?<hr />:<></>}</li>
        <li onClick={() => SetMenu("men")}><Link style={{textDecoration: "none", color: "black"}} to="/men">Men</Link>{menu==="men"?<hr />:<></>}</li>
        <li onClick={() => SetMenu("women")}><Link style={{textDecoration: "none", color: "black"}} to="/women">Women</Link>{menu==="women"?<hr />:<></>}</li>
        <li onClick={() => SetMenu("kids")}><Link style={{textDecoration: "none", color: "black"}} to="/kids">Kids</Link>{menu==="kids"?<hr />:<></>}</li>
      </ul>
      <div className="nav-login-cart">
        <Link to="/login"><button>Login</button></Link>
        <Link to="/cart"><img src={cart_icon} alt="" /></Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  )
}

export default Navbar