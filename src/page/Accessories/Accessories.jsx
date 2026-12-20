import { useState } from "react";
import useFetch from "../../hooks/useFetch";
import ProductGrid from "../../components/common/ProductGrid";

const tabs = [
  { slug: "mobile-accessories", label: "Mobile" },
  { slug: "sports-accessories", label: "Sports" },
  { slug: "sunglasses", label: "Sunglasses" },
  { slug: "mens-watches", label: "Men's Watches" },
  { slug: "womens-watches", label: "Women's Watches" },
  { slug: "womens-jewellery", label: "Jewellery" },
];

function Accessories() {
  const [active, setActive] = useState(tabs[0].slug);
  const { data, loading, error } = useFetch(`https://dummyjson.com/products/category/${active}`);

  return (
    <div className="container mar">
      <h1 className="mb-6 text-3xl font-bold">Accessories</h1>
      <div className="mb-8 flex flex-wrap gap-3">
        {tabs.map((t) => (
          <button
            key={t.slug}
            onClick={() => setActive(t.slug)}
            className={`rounded-full px-5 py-2 text-sm font-semibold ${
              active === t.slug ? "bg-[#0090f0] text-white" : "bg-[#f3f3f3] text-[#253237] hover:bg-[#e5e5e5]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {loading && <p className="py-16 text-center">Loading...</p>}
      {error && <p className="py-16 text-center text-red-500">{error}</p>}
      {data && <ProductGrid products={data.products} />}
    </div>
  );
}

export default Accessories;
