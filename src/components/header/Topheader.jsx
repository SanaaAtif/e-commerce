import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../img/logo.png";
import { FaSearch, FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { CartContextProvider } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import "./header.css";

function Topheader() {
  const { totalItems } = useContext(CartContextProvider);
  const { wishlist } = useContext(WishlistContext);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    const q = query.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <div className="top_header">
      <div className="container">
        <Link to="/">
          <img src={logo} alt="logo" />
        </Link>
        <form className="box_container" onSubmit={handleSearch}>
          <input
            type="text"
            name="search"
            id="search"
            placeholder="search of product"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit"><FaSearch /></button>
        </form>
        <div className="headear_icons">
          <Link to="/wishlist" className="icon"><FaRegHeart /><span className="count">{wishlist.length}</span></Link>
          <Link to="/cart" className="icon"><TiShoppingCart /><span className="count">{totalItems}</span></Link>
        </div>
      </div>
    </div>
  );
}

export default Topheader;
