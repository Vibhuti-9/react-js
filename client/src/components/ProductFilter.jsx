export default function ProductFilter({ category, setCategory, sort, setSort }) {
  return (
    <div className="product-filter">
      <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
        <option value="">All categories</option>
        <option value="Women">Women</option>
        <option value="Men">Men</option>
        <option value="Accessories">Accessories</option>
        <option value="Kids">Kids</option>
        <option value="Ethnic">Ethnic</option>
        <option value="Sportswear">Sportswear</option>
        <option value="Nightwear">Nightwear</option>
        <option value="Winter Wear">Winter Wear</option>
        <option value="Footwear">Footwear</option>
      </select>
      <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
        <option value="featured">Featured</option>
        <option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option>
        <option value="newest">Newest</option>
      </select>
    </div>
  );
}