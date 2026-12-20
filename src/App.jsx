import Topheader from "./components/header/Topheader";
import Btmheader from "./components/header/Btmheader";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./page/Home/Home";
import { Route, Routes } from "react-router-dom";
import ProductDetails from "./page/ProductDetails/ProductDetails";
import About from "./page/About/About";
import Accessories from "./page/Accessories/Accessories";
import Contact from "./page/Contact/Contact";
import Blog from "./page/Blog/Blog";
import Cart from "./page/Home/Cart/Cart";
import Wishlist from "./page/Wishlist/Wishlist";
import Category from "./page/Category/Category";
import Login from "./page/Login/Login";
import Register from "./page/Register/Register";
import Search from "./page/Search/Search";
import Checkout from "./page/Checkout/Checkout";

function App() {
  return (
    <>
      <ScrollToTop />
      <header>
        <Topheader />
        <Btmheader />
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/category/:slug" element={<Category />} />
        <Route path="/search" element={<Search />} />
        <Route path="/about" element={<About />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<div className="container mar"><h1>404 - Page not found</h1></div>} />
      </Routes>
    </>
  );
}

export default App;
