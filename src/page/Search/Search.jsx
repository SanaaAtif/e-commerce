import { useSearchParams } from "react-router-dom";
import ProductGrid from "../../components/common/ProductGrid";
import useFetch from "../../hooks/useFetch";

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get("q") || "";
  const { data, loading, error } = useFetch(
    `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}&limit=40`
  );

  return (
    <div className="container mar">
      <h1 className="mb-6 text-3xl font-bold">Results for "{q}"</h1>
      {loading && <p className="py-16 text-center">Loading...</p>}
      {error && <p className="py-16 text-center text-red-500">{error}</p>}
      {data && <ProductGrid products={data.products} />}
    </div>
  );
}
