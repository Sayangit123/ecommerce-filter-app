import { useNavigate } from "react-router-dom";

function ProductCard({ product, addToCart, addToWishlist }) {
  const navigate = useNavigate();

  const discountedPrice =
    product.price - Math.round((product.price * product.discount) / 100);

  return (
    <div className="product-card">
      <div className="image-box">
        <img src={product.image} alt={product.name} />

        <span className="discount-badge">{product.discount}% OFF</span>

        <span className={product.inStock ? "stock-badge" : "out-badge"}>
          {product.inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      <div className="card-body">
        <p className="card-category">{product.category}</p>

        <h3 className="card-title">{product.name}</h3>

        <div className="rating-line">
          <span>⭐ {product.rating}</span>
          <span>{product.reviews} reviews</span>
        </div>

        <div className="price-line">
          <span className="new-price">₹{discountedPrice}</span>
          <span className="old-price">₹{product.price}</span>
        </div>

        <div className="card-buttons">
          <button onClick={() => addToWishlist(product)} className="like-btn">
            ♡
          </button>

          <button onClick={() => addToCart(product)} className="cart-btn">
            Add to Cart
          </button>
        </div>

        <button
          className="details-btn"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;