import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { FaCartArrowDown, FaShare, FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import "./productdetails.css";
import SlideProduct from "../../components/slideProducts/SlideProduct";
import useFetch from "../../hooks/useFetch";
import Stars from "../../components/common/Stars";
import { CartContextProvider } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();
  // key={id} resets the selected image and quantity when navigating to another product
  return <Details key={id} id={id} />;
}

function Details({ id }) {
  const [selectedImg, setSelectedImg] = useState(null);
  const [qty, setQty] = useState(1);
  const { addCart } = useContext(CartContextProvider);
  const { isInWishlist, toggleWishlist } = useContext(WishlistContext);

  const { data: product, loading, error } = useFetch(`https://dummyjson.com/products/${id}`);
  const { data: relatedData } = useFetch(
    product ? `https://dummyjson.com/products/category/${product.category}` : null
  );
  const related = relatedData?.products.filter((p) => p.id !== product.id) ?? [];

  if (loading) {
    return <div className="loading_screen"><p>Loading....</p></div>;
  }
  if (error || !product) {
    return <div className="container mar"><h2>{error || "Product not found"}</h2></div>;
  }
  const mainImg = selectedImg ?? product.thumbnail;

  const liked = isInWishlist(product.id);

  function share() {
    const url = window.location.href;
    if (navigator.share) navigator.share({ title: product.title, url }).catch(() => {});
    else {
      navigator.clipboard?.writeText(url);
      alert("Product link copied!");
    }
  }

  return (
    <>
      <div className="product_details container">
        <div className="img_item">
          <div className="big_img">
            <img src={mainImg} alt={product.title} />
          </div>
          <div className="sm_img">
            {product.images.map((img, index) => (
              <img key={index} src={img} alt={product.title} onClick={() => setSelectedImg(img)} />
            ))}
          </div>
        </div>
        <div className="details_item">
          <div className="name"><p>{product.title}</p></div>
          <Stars rating={product.rating} />
          <p className="price">${product.price}</p>
          <h4>availability<span> {product.availabilityStatus}</span></h4>
          <h4>brand<span> {product.brand ?? "-"}</span></h4>
          <p className="parag">{product.description}</p>
          <h4>stock<span> {product.stock}</span></h4>

          <div className="mb-4 inline-flex items-center rounded-full border border-[#a0a0a0] px-3 py-2">
            <button className="h-6 w-6 text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span className="w-10 text-center" style={{ color: "#191919" }}>{qty}</span>
            <button className="h-6 w-6 text-lg" onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}>+</button>
          </div>

          <button className="btn" onClick={() => addCart(product, qty)} disabled={product.stock === 0}>
            Add To Cart
            <FaCartArrowDown />
          </button>
          <div className="icon">
            <span onClick={() => toggleWishlist(product)} style={{ cursor: "pointer" }}>
              {liked ? <FaHeart style={{ color: "#e11d48" }} /> : <FaRegHeart />}
            </span>
            <span onClick={share} style={{ cursor: "pointer" }}><FaShare /></span>
          </div>
        </div>
      </div>
      <SlideProduct data={related} title={product.category} />
    </>
  );
}

export default ProductDetails;
