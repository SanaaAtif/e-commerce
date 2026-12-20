import { useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../../context/WishlistContext";
import { CartContextProvider } from "../../context/CartContext";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const { addCart } = useContext(CartContextProvider);

  return (
    <div className="container mar">
      <h1 className="mb-6 text-center text-3xl font-bold">My Wishlist</h1>
      {wishlist.length === 0 ? (
        <div className="py-16 text-center text-gray-500">
          <p className="mb-4">Your wishlist is empty.</p>
          <Link to="/" className="rounded-full bg-[#0090f0] px-6 py-3 font-semibold text-white">Start shopping</Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-300 text-sm uppercase text-[#7f7f7f]">
                <th className="px-2 py-2 text-left">Product</th>
                <th className="px-2 py-2">Price</th>
                <th className="px-2 py-2">Stock</th>
                <th className="px-2 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {wishlist.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 text-center">
                  <td className="px-2 py-3 text-left">
                    <Link to={`/products/${p.id}`} className="flex items-center gap-3">
                      <img src={p.thumbnail} alt={p.title} className="h-[80px] w-[80px] object-contain" />
                      <span className="text-[#253237]">{p.title}</span>
                    </Link>
                  </td>
                  <td className="px-2 py-3">${p.price.toFixed(2)}</td>
                  <td className="px-2 py-3">{p.availabilityStatus ?? (p.stock > 0 ? "In Stock" : "Out of Stock")}</td>
                  <td className="px-2 py-3">
                    <button
                      onClick={() => { addCart(p); removeFromWishlist(p.id); }}
                      className="mr-2 rounded-full bg-[#0090f0] px-4 py-2 text-sm font-semibold text-white"
                    >
                      Move to cart
                    </button>
                    <button
                      onClick={() => removeFromWishlist(p.id)}
                      className="rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:border-red-500 hover:text-red-500"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Wishlist;
