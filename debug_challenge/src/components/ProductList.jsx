import React from "react";
import "./ProductList.css";

function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="no-products">No products found</p>;
  }

  return (
    <div className="product-container">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <h3>{product.name}</h3>
          <p className="category">{product.category}</p>
          <p className="price">₹{product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default ProductList;