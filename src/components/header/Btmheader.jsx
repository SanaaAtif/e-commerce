import { useState, useEffect, useContext } from "react";
import { IoMenu } from "react-icons/io5";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link } from 'react-router-dom';
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const navLinks = [
    { title: "Home", link: "/" },
    { title: "About", link: "/about" },
    { title: "Accessories", link: "/accessories" },
    { title: "Blog", link: "/blog" },
    { title: "Contact", link: "/contact" }
];
function Btmheader() {
    const { user, logout } = useContext(AuthContext);
    const [categories, setcategories] = useState([])
    const[categoryopen, setcategoryopen]=useState(false)
  useEffect(()=> {
  fetch('https://dummyjson.com/products/categories')
  .then((res)=>res.json())
  .then((data)=>setcategories(data) )
  },[]);
  const location = useLocation();
  return (
    <div className="btm_header">
        <div className="container">
            <nav className="nav">
                <div className="category_nav">
                    <div className="category_btn" onClick={()=>setcategoryopen(!categoryopen)}>
                    <IoMenu/>
                    <p>Browse Category</p>
                    <IoMdArrowDropdown/>
                    <div className={`category_list ${categoryopen?"active":""} ` }>
                    {categories.map((category) => (
                    <Link  key={category.slug} to={`/category/${category.slug}`} onClick={()=>setcategoryopen(false)}>{category.name}</Link>
))}
</div>
                    </div></div>
                    <div className="nav_links">
     
                    {navLinks.map((item)=>(
                   <li key={item.link} className={location.pathname===item.link?"active":""}> <Link  to={item.link}>{item.title}</Link>

                  </li> ) )}

                    </div>
                
            </nav>
          <div className="sign_regs_icons">
            {user ? (
              <>
                <span style={{ marginRight: 10 }}>Hi, {user.firstName || user.username}</span>
                <a href="#logout" onClick={(e) => { e.preventDefault(); logout(); }}>Logout</a>
              </>
            ) : (
              <>
                <Link to="/login"><PiSignInBold /></Link>
                <Link to="/register"><FaUserPlus /></Link>
              </>
            )}
          </div>
        </div>
    </div>
  );
}
export default Btmheader;