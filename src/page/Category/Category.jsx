import { useState } from "react";
import { useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import ProductGrid from "../../components/common/ProductGrid";

const formatTitle = (t) => t.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

function Category() {
  const { slug } = useParams();
  const [sort, setSort] = useState("default");
  const { data, loading, error } = useFetch(`https://dummyjson.com/products/category/${slug}`);
  const products = data?.products ?? [];

  const sorted = [...products];
  if (sort === "low") sorted.sort((a, b) => a.price - b.price);
  if (sort === "high") sorted.sort((a, b) => b.price - a.price);
  if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);

  return (
    <div className="container mar">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">{formatTitle(slug)}</h1>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border border-gray-300 p-2"
        >
          <option value="default">Sort: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
      {loading && <p className="py-16 text-center">Loading...</p>}
      {error && <p className="py-16 text-center text-red-500">{error}</p>}
      {!loading && !error && <ProductGrid products={sorted} />}
    </div>
  );
}

export default Category;
