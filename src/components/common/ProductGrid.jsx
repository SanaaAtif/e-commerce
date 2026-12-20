import Product from "../slideProducts/Product";

export default function ProductGrid({ products }) {
  if (!products?.length) {
    return <p className="py-16 text-center text-gray-500">No products found.</p>;
  }
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((p) => (
        <Product key={p.id} product={p} />
      ))}
    </div>
  );
}
