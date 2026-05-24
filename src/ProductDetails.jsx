import { useParams, useNavigate } from "react-router-dom";
import products from "./products";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="simple-page">
        <h1>Product Not Found</h1>
        <button onClick={() => navigate("/products")}>Back to Products</button>
      </div>
    );
  }

  const discountedPrice =
    product.price - Math.round((product.price * product.discount) / 100);

  return (
    <div className="details-page">
      <img src={product.image} alt={product.name} />

      <div className="details-content">
        <p className="card-category">{product.category}</p>
        <h1>{product.name}</h1>

        <p className="details-rating">
          ⭐ {product.rating} | {product.reviews} reviews
        </p>

        <div className="price-line">
          <span className="new-price">₹{discountedPrice}</span>
          <span className="old-price">₹{product.price}</span>
        </div>

        <p>
          This is a premium quality {product.name}. It belongs to the{" "}
          {product.category} category and comes with {product.discount}% discount.
        </p>

        <p className={product.inStock ? "available" : "unavailable"}>
          {product.inStock ? "Available in stock" : "Currently out of stock"}
        </p>

        <button onClick={() => navigate("/products")} className="details-btn">
          Back to Products
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;