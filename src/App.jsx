import "./index.css";
import {
  Routes,
  Route,
  NavLink,
  useNavigate,
  useParams,
} from "react-router-dom";

import { useMemo, useState } from "react";
import products from "./products";
import ProductCard from "./ProductCard";
import FilterSidebar from "./FilterSidebar";
import ProductDetails from "./ProductDetails";

function Navbar({ navSearch, setNavSearch, cartItems, wishlistItems }) {
  const navigate = useNavigate();

  const handleNavbarSearch = (e) => {
    e.preventDefault();
    navigate("/products");
  };

  return (
    <nav className="navbar">
      <div className="logo-box" onClick={() => navigate("/")}>
        <div className="logo-icon">e</div>
        <div>
          <h2>ShopMate</h2>
          <p>Smart Shopping, Better Living</p>
        </div>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/products">Products</NavLink>
        </li>
        <li>
          <NavLink to="/categories">Categories</NavLink>
        </li>
        <li>
          <NavLink to="/deals">Deals</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
      </ul>

      <form className="nav-actions" onSubmit={handleNavbarSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={navSearch}
          onChange={(e) => setNavSearch(e.target.value)}
        />

        <button
          type="button"
          onClick={() => navigate("/wishlist")}
          className="nav-icon-btn"
        >
          ♡ <small>{wishlistItems.length}</small>
        </button>

        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="nav-icon-btn"
        >
          🛒 <small>{cartItems.length}</small>
        </button>
      </form>
    </nav>
  );
}

function HomePage({ navSearch, addToCart, addToWishlist }) {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("");

  const finalSearch = navSearch || search;

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchSearch =
        product.name.toLowerCase().includes(finalSearch.toLowerCase()) ||
        product.category.toLowerCase().includes(finalSearch.toLowerCase());

      const matchCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      return (
        matchSearch &&
        matchCategory &&
        product.price <= maxPrice &&
        product.rating >= minRating
      );
    });

    if (sortBy === "low-high")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === "high-low")
      result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === "rating")
      result = [...result].sort((a, b) => b.rating - a.rating);
    if (sortBy === "discount")
      result = [...result].sort((a, b) => b.discount - a.discount);

    return result;
  }, [finalSearch, selectedCategories, maxPrice, minRating, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setSelectedCategories([]);
    setMaxPrice(100000);
    setMinRating(0);
    setSortBy("");
  };

  return (
    <>
      <section className="hero-section">
        <div>
          <h1 className="hero-title">
            Discover Products That Match Your Style
          </h1>
          <p className="hero-subtitle">
            Filter by category, price, rating and sort products instantly.
          </p>
          <div className="hero-buttons">
            <span>Real-time Search</span>
            <span>Advanced Filters</span>
            <span>Smart Sorting</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="shopping-bag">🛍️</div>
          <div className="gift-box">🎁</div>
          <div className="discount-tag">%</div>
        </div>
      </section>

      <div className="content-layout">
        <FilterSidebar
          selectedCategories={selectedCategories}
          setSelectedCategories={setSelectedCategories}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          minRating={minRating}
          setMinRating={setMinRating}
          clearFilters={clearFilters}
        />

        <main className="product-section">
          <div className="search-sort-box">
            <input
              type="text"
              placeholder="Search by product or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="">Sort By</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="rating">Highest Rating</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>

          <div className="result-info">
            Showing <span>{filteredProducts.length}</span> of {products.length}{" "}
            products
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                addToWishlist={addToWishlist}
              />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

function CategoriesPage() {
  const navigate = useNavigate();
  const categories = [
    "Mobile",
    "Electronics",
    "Fashion",
    "Accessories",
    "Gaming",
    "Home",
  ];

  return (
    <div className="simple-page">
      <h1>Shop by Categories</h1>
      <p>Click any category to see products.</p>

      <div className="category-grid">
        {categories.map((cat) => (
          <div
            className="category-card"
            key={cat}
            onClick={() => navigate(`/category/${cat}`)}
          >
            <h2>{cat}</h2>
            <p>
              {products.filter((item) => item.category === cat).length} Products
              Available
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CategoryProducts({ addToCart, addToWishlist }) {
  const { categoryName } = useParams();

  const categoryProducts = products.filter(
    (item) => item.category.toLowerCase() === categoryName.toLowerCase(),
  );

  return (
    <div className="simple-page">
      <h1>{categoryName} Products</h1>
      <p>Showing all products from {categoryName} category.</p>

      <div className="product-grid mt-8">
        {categoryProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            addToWishlist={addToWishlist}
          />
        ))}
      </div>
    </div>
  );
}

function DealsPage() {
  const navigate = useNavigate();
  const deals = [...products].sort((a, b) => b.discount - a.discount);

  return (
    <div className="simple-page">
      <h1>Best Deals</h1>
      <p>Click any deal card to open product details.</p>

      <div className="deal-grid">
        {deals.map((item) => (
          <div
            className="deal-card"
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
          >
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
            <p>{item.discount}% OFF</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="simple-page">
      <h1>About ShopMate</h1>
      <p>
        ShopMate is a React product catalog with filtering, sorting, wishlist,
        cart and product details features.
      </p>

      <div className="about-box">
        <div>
          <h2>Fast Filtering</h2>
          <p>Products update instantly using React state and useMemo.</p>
        </div>

        <div>
          <h2>Responsive UI</h2>
          <p>The design works smoothly on all screen sizes.</p>
        </div>

        <div>
          <h2>Cart System</h2>
          <p>Add and remove products from cart easily.</p>
        </div>
      </div>
    </div>
  );
}

function CartPage({ cartItems, removeFromCart }) {
  return (
    <div className="simple-page">
      <h1>Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>No items added to cart yet.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h2>{item.name}</h2>
                <p>₹{item.price}</p>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove Item
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function WishlistPage({ wishlistItems, removeFromWishlist }) {
  return (
    <div className="simple-page">
      <h1>Your Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <p>No liked products yet.</p>
      ) : (
        <div className="cart-list">
          {wishlistItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h2>{item.name}</h2>

                <p>⭐ {item.rating}</p>

                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  Remove Item
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function App() {
  const [navSearch, setNavSearch] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);

  const addToCart = (product) => {
    const exists = cartItems.find((item) => item.id === product.id);
    if (!exists) setCartItems([...cartItems, product]);
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const addToWishlist = (product) => {
    const exists = wishlistItems.find((item) => item.id === product.id);
    if (!exists) setWishlistItems([...wishlistItems, product]);
  };

  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  return (
    <div className="app-container">
      <Navbar
        navSearch={navSearch}
        setNavSearch={setNavSearch}
        cartItems={cartItems}
        wishlistItems={wishlistItems}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              navSearch={navSearch}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/products"
          element={
            <HomePage
              navSearch={navSearch}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route
          path="/category/:categoryName"
          element={
            <CategoryProducts
              addToCart={addToCart}
              addToWishlist={addToWishlist}
            />
          }
        />

        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/deals" element={<DealsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/cart"
          element={
            <CartPage cartItems={cartItems} removeFromCart={removeFromCart} />
          }
        />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              wishlistItems={wishlistItems}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>

      <footer className="footer">
        <div>
          <h2>ShopMate</h2>
          <p>Your one-stop place for smart online shopping.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Products</p>
          <p>Categories</p>
          <p>Deals</p>
        </div>

        <div>
          <h3>Customer Service</h3>
          <p>Help Center</p>
          <p>Return Policy</p>
          <p>Terms & Conditions</p>
        </div>

        <div>
          <h3>Newsletter</h3>
          <div className="newsletter">
            <input type="email" placeholder="Enter your email" />
            <button>Subscribe</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
