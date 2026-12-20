import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CartContextProvider } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import { checkoutSchema } from "../../utils/Schema";

const makeOrderId = () => Math.floor(100000 + Math.random() * 900000);

export default function Checkout() {
  const { cart, subtotal, clearCart } = useContext(CartContextProvider);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orderId, setOrderId] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user ? `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() : "",
      email: user?.email ?? "",
      payment: "cod",
    },
  });

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 800)); // simulated order request
    console.log("Order placed:", { customer: data, items: cart, total: subtotal });
    setOrderId(makeOrderId());
    clearCart();
  };

  if (orderId) {
    return (
      <div className="container mar py-16 text-center">
        <h1 className="mb-3 text-3xl font-bold text-green-600">Thank you for your order!</h1>
        <p className="mb-6 text-gray-600">Your order number is #{orderId}.</p>
        <button onClick={() => navigate("/")} className="rounded-full bg-[#0090f0] px-8 py-3 font-semibold text-white">
          Continue shopping
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mar py-16 text-center">
        <p className="mb-4 text-gray-500">Your cart is empty.</p>
        <Link to="/" className="rounded-full bg-[#0090f0] px-8 py-3 font-semibold text-white">Go shopping</Link>
      </div>
    );
  }

  const input = "w-full rounded-lg border border-gray-300 p-3";
  const err = (e) => e && <p className="mt-1 text-sm text-red-500">{e.message}</p>;

  return (
    <div className="container mar">
      <h1 className="mb-8 text-center text-3xl font-bold">Checkout</h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-xl border border-gray-200 p-6 lg:col-span-2">
          <div><input className={input} placeholder="Full name" {...register("fullName")} />{err(errors.fullName)}</div>
          <div><input className={input} type="email" placeholder="Email" {...register("email")} />{err(errors.email)}</div>
          <div><input className={input} placeholder="Phone" {...register("phone")} />{err(errors.phone)}</div>
          <div><input className={input} placeholder="Address" {...register("address")} />{err(errors.address)}</div>
          <div><input className={input} placeholder="City" {...register("city")} />{err(errors.city)}</div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2"><input type="radio" value="cod" {...register("payment")} /> Cash on delivery</label>
            <label className="flex items-center gap-2"><input type="radio" value="card" {...register("payment")} /> Card</label>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-[#00b206] p-4 font-semibold text-white hover:bg-[#009a05] disabled:opacity-50"
          >
            {isSubmitting ? "Placing order..." : "Place order"}
          </button>
        </form>

        <div className="h-fit rounded-xl bg-[#f3f3f3] p-6">
          <h2 className="mb-4 text-xl font-semibold">Order summary</h2>
          {cart.map((p) => (
            <div key={p.id} className="flex justify-between py-2 text-sm">
              <span className="text-[#253237]">{p.title} × {p.quantity ?? 1}</span>
              <span className="text-[#253237]">${(p.price * (p.quantity ?? 1)).toFixed(2)}</span>
            </div>
          ))}
          <div className="mt-3 flex justify-between border-t border-gray-300 pt-3 font-semibold">
            <span className="text-[#253237]">Total</span>
            <span className="text-[#253237]">${subtotal.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
