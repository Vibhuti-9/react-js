import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductFilter from '../components/ProductFilter';
import { products } from '../data';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || '';
  const [sort, setSort] = useState('featured');
  const search = searchParams.get('search') || '';

  const setCategory = (value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set('category', value);
    else next.delete('category');
    setSearchParams(next);
  };

  const filtered = useMemo(() => {
    let result = category ? products.filter((item) => item.categoryName === category) : [...products];
    if (search) {
      const query = search.toLowerCase();
      result = result.filter((item) =>
        item.name.toLowerCase().includes(query) ||
        item.categoryName.toLowerCase().includes(query)
      );
    }
    if (sort === 'price-low') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result.sort((a, b) => b.price - a.price);
    return result;
  }, [category, sort, search]);
  return (
    <main className="container section-block">
      <div className="page-heading"><p className="eyebrow">The collection</p><h1>{search ? `Results for "${search}"` : `${category || 'All'} essentials`}</h1></div>
      <ProductFilter category={category} setCategory={setCategory} sort={sort} setSort={setSort} />
      {filtered.length ? (
        <div className="row g-4">{filtered.map((product) => <div className="col-sm-6 col-lg-3" key={product._id}><ProductCard product={product} /></div>)}</div>
      ) : (
        <div className="empty-state"><h2>No products found</h2><p>Try a different name or category.</p></div>
      )}
    </main>
  );
}