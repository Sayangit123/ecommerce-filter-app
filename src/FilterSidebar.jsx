function FilterSidebar({
  selectedCategories,
  setSelectedCategories,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  clearFilters,
}) {
  const categories = [
    "Mobile",
    "Electronics",
    "Fashion",
    "Accessories",
    "Gaming",
    "Home",
  ];

  const ratings = [0, 3, 4, 4.5];

  const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(
        selectedCategories.filter((item) => item !== category)
      );
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Filters</h2>
        <button onClick={clearFilters}>Clear</button>
      </div>

      <div className="filter-block">
        <h3>Category</h3>

        {categories.map((category) => (
          <label key={category} className="category-label">
            <input
              type="checkbox"
              checked={selectedCategories.includes(category)}
              onChange={() => handleCategoryChange(category)}
            />

            <span>{category}</span>
          </label>
        ))}
      </div>

      <div className="filter-block">
        <h3>Price Range</h3>

        <input
          type="range"
          min="1000"
          max="100000"
          step="1000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="price-range"
        />

        <div className="price-box">
          <span>₹1,000</span>
          <span>₹{maxPrice}</span>
        </div>
      </div>

      <div className="filter-block">
        <h3>Rating</h3>

        <div className="rating-buttons">
          {ratings.map((rating) => (
            <button
              key={rating}
              onClick={() => setMinRating(rating)}
              className={minRating === rating ? "rating-active" : "rating-btn"}
            >
              {rating === 0 ? "All" : `${rating}+ ⭐`}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

export default FilterSidebar;