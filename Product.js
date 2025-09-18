import React from 'react';
import { useCart } from '../../context/CartContext';
import './Product.css';

const Product = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      abilities: product.abilities,
      base_experience: product.base_experience
    });
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      
      <div className="product-info">
        <h3 className="product-name">
          {product.name.charAt(0).toUpperCase() + product.name.slice(1)}
        </h3>
        
        <p className="product-experience">
          Base Experience: {product.base_experience}
        </p>
        
        <div className="product-abilities">
          <h4>Abilities:</h4>
          <ul>
            {product.abilities.slice(0, 2).map((ability, index) => (
              <li key={index}>{ability.ability.name}</li>
            ))}
          </ul>
        </div>
        
        <div className="product-price">
          <span className="price">${product.price}</span>
        </div>
        
        <button 
          className="add-to-cart-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Product;
