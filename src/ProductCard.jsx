// import React from "react";

// function ProductCard({ product }) {
//   return (
//     <div className="card">
//       <h3>{product.name}</h3>
//       <p>Price: ${product.price}</p>
//     </div>
//   );
// }

// export default ProductCard;
// import React from "react";

// function ProductCard({ product }) {
//   return (
//     <div className="card">
//       <img
//         src={product.img}
//         alt={product.name}
//         style={{ width: "100%", borderRadius: "8px", objectFit: "cover", height: "200px" }}
//       />
//       <h3>{product.name}</h3>
//       <p>Price: ₹{product.price}</p>
//     </div>
//   );
// }

// export default ProductCard;


import React from "react";
import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="price">₹{product.price}</p>
        <button className="buy-btn">Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
