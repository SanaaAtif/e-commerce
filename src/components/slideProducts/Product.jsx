import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaCartArrowDown, FaShare, FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { CartContextProvider } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import Stars from "../common/Stars";

function Product({ product }) {
  const { addCart } = useContext(CartContextProvider);
  const { isInWishlist, toggleWishlist } = useContext(WishlistContext);
  const liked = isInWishlist(product.id);

  function share() {
    const url = `${window.location.origin}/products/${product.id}`;
    if (navigator.share) {
      navigator.share({ title: product.title, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url);
      alert("Product link copied!");
    }
  }

  return (
    <div className="product">
      <Link to={`/products/${product.id}`}>
        <div className="img_product">
          <img src={product.thumbnail} alt={product.title} />
        </div>
        <p className="name_product">{product.title}</p>
        <Stars rating={product.rating} />
      </Link>

      <p className="price"><span>${product.price}</span></p>
      <div className="icons">
        <span onClick={() => addCart(product)} title="Add to cart"><FaCartArrowDown /></span>
        <span onClick={() => toggleWishlist(product)} title="Wishlist">
          {liked ? <FaHeart style={{ color: "#e11d48" }} /> : <FaRegHeart />}
        </span>
        <span onClick={share} title="Share"><FaShare /></span>
      </div>
    </div>
  );
}

export default Product;
