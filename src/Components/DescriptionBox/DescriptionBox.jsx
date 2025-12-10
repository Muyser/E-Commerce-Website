import "./DescriptionBox.css"

function DescriptionBox() {
  return (
    <div className="description-box">
      <div className="description-box-navigator">
        <div className="description-box-nav-box">Description</div>
        <div className="description-box-nav-box fade">Reviews</div>
      </div>
      <div className="description-box-description">
      <p>An e-commerce website is an online platform that facilitates 
          buying and selling of products or services over the internet. It 
          serves as a virtual marketplace where businesses and individuals 
          showcase their products, interact with customers, and conduct 
          transactions without the need for a physical presence. E-commerce 
          websites have gained immense popularity due to their convenience, 
          accessibility, and the global reach they offer.</p>
          <p>E-commerce website typically display the product services as details description, image, prices, and any available servies(e.g., colors). Each usually has own details with relevant information.</p>
      </div>
    </div>
  )
}

export default DescriptionBox