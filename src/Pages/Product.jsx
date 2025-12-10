import  { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from "react-router-dom"
import Bread from '../Components/Bread/Bread'
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay'
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox'
import RelatedProduct from '../Components/RelatedProduct/RelatedProduct'

function Product() {
  const { all_product } = useContext(ShopContext)
  const { productId } = useParams()

  const product = all_product.find((e) => e.id === Number(productId))
  console.log(product)
  return (
    <div>
      <Bread product={product}/>
      <ProductDisplay product={product}/>
      <DescriptionBox />
      <RelatedProduct />
    </div>
  )
}

export default Product
