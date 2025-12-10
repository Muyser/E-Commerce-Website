import "./ProductDisplay.css"
import star_icon from "../assets/star_icon.png"
import star_dull_icon from "../assets/star_dull_icon.png"
import { useContext } from "react"
import { ShopContext } from "../../Context/ShopContext"

function ProductDisplay(props) {
  const { product } = props
  const {  addToCart } = useContext(ShopContext)
  return (
    <div className="product-display">
      <div className="product-display-left">
        <div className="product-display-img-list">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="product-display-img">
          <img className="product-display-main-img" src={product.image} alt="" />
        </div>
      </div>
      <div className="product-display-right">
        <h1>{product.name}</h1>
        <div className="product-display-right-stars">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
          <p>(122)</p>
        </div>
        <div className="product-display-right-prices">
          <div className="product-display-right-price-old">${product.old_price}</div>
          <div className="product-display-right-price-new">${product.new_price}</div>
        </div>
        <div className="product-display-right-description">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maiores aut corrupti, quasi similique debitis cum itaque
        </div>
        <div className="product-display-right-size">
          <h1>Select Size</h1>
          <div className="product-display-right-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
          <button onClick={() => {addToCart(product.id)}}>ADD TO CART</button>
          <p className="product-display-right-category">Category : <span>Women, T-Shirt, Crop Top</span></p>
          <p className="product-display-right-category">Tags : <span>Modern, Latest</span></p>
        </div>
      </div>
    </div>
  )
}

export default ProductDisplay