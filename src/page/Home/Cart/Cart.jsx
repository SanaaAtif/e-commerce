import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContextProvider } from "../../../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty, clearCart, subtotal } =
    useContext(CartContextProvider);

  const getQty = (p) => p.quantity ?? 1;

  return (
    <section className="w-full px-4 py-9 sm:px-8 mt-[180px]">
      <h1 className="text-center text-[32px] font-semibold text-[#191919]">
        My Shopping Cart
      </h1>

      <div className="mt-8 flex flex-col items-start gap-6 lg:flex-row">
        {/* الجدول */}
        <div className="w-full rounded-xl bg-white p-4 lg:w-2/3">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-400 text-sm font-medium uppercase tracking-wide text-[#7f7f7f]">
                  <th className="px-2 py-2 text-left">Product</th>
                  <th className="px-2 py-2">Price</th>
                  <th className="px-2 py-2">Quantity</th>
                  <th className="px-2 py-2">Subtotal</th>
                  <th className="w-10 px-2 py-2"></th>
                </tr>
              </thead>

              <tbody>
                {cart.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-gray-500">
                      Your cart is empty.
                    </td>
                  </tr>
                ) : (
                  cart.map((product) => (
                    <tr key={product.id} className="text-center">
                      <td className="px-2 py-3 text-left">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.thumbnail}
                            alt={product.title}
                            className="h-[100px] w-[100px] shrink-0 object-contain"
                          />
                          <span className="min-w-[120px]">{product.title}</span>
                        </div>
                      </td>

                      <td className="px-2 py-3">${product.price.toFixed(2)}</td>

                      <td className="px-2 py-3">
                        <div className="mx-auto inline-flex items-center justify-around rounded-full border border-[#a0a0a0] px-3 py-2">
                          <button
                            onClick={() => decreaseQty(product.id)}
                            className="h-6 w-6 text-lg leading-none text-[#666] hover:text-black"
                          >
                            −
                          </button>
                          <span className="w-10 text-center text-base text-[#191919]">
                            {getQty(product)}
                          </span>
                          <button
                            onClick={() => increaseQty(product.id)}
                            className="h-6 w-6 text-lg leading-none text-[#1a1a1a] hover:text-black"
                          >
                            +
                          </button>
                        </div>
                      </td>

                      <td className="px-2 py-3">
                        ${(product.price * getQty(product)).toFixed(2)}
                      </td>

                      <td className="px-2 py-3">
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#ccc] text-sm text-[#666] hover:border-red-500 hover:text-red-500"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

              <tfoot>
                <tr className="border-t border-gray-400">
                  <td className="px-2 py-3" colSpan={3}>
                    <Link to="/" className="inline-block rounded-full bg-[#f2f2f2] px-8 py-3.5 text-sm font-semibold text-[#4c4c4c] hover:bg-[#e8e8e8]">
                      Return to shop
                    </Link>
                  </td>
                  <td className="px-2 py-3" colSpan={2}>
                    <button
                      onClick={clearCart}
                      disabled={cart.length === 0}
                      className="rounded-full bg-[#f2f2f2] px-8 py-3.5 text-sm font-semibold text-[#4c4c4c] hover:bg-[#e8e8e8] disabled:opacity-50"
                    >
                      Clear Cart
                    </button>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* ملخص الطلب */}
        <div className="w-full rounded-lg bg-white p-6 lg:w-1/3">
          <h2 className="mb-2 text-xl font-medium text-[#191919]">Cart Total</h2>

          <div className="flex items-center justify-between py-3">
            <span className="text-base text-[#4c4c4c]">Total:</span>
            <span className="text-base font-semibold text-[#191919]">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-gray-200 py-3">
            <span className="text-sm text-[#4c4c4c]">Shipping:</span>
            <span className="text-sm font-medium text-[#191919]">Free</span>
          </div>

          <div className="flex items-center justify-between border-b border-gray-200 py-3">
            <span className="text-sm text-[#4c4c4c]">Subtotal:</span>
            <span className="text-sm font-medium text-[#191919]">
              ${subtotal.toFixed(2)}
            </span>
          </div>

          {cart.length === 0 ? (
            <button
              disabled
              className="mt-5 w-full cursor-not-allowed rounded-full bg-gray-300 px-10 py-4 text-base font-semibold text-white"
            >
              Proceed to checkout
            </button>
          ) : (
            <Link
              to="/checkout"
              className="mt-5 block w-full rounded-full bg-[#00b206] px-10 py-4 text-center text-base font-semibold text-white hover:bg-[#009a05]"
            >
              Proceed to checkout
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
