import { useEffect, useState } from 'react'
import "./home.css";
import HeroSlider from "../../components/HeroSlider";
import SlideProduct from "../../components/slideProducts/SlideProduct";
const categories=[
  "smartphones",
  "mens-watches",
  "mobile-accessories",
  "laptops",
  "sports-accessories",
  "sunglasses"

]
function Home() {
  const [products, setProducts] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  useEffect(()=>{
    const fetchProducts= async()=>{
      try{
        const results=await Promise.all(
          categories.map(async(category) =>{
            const result= await fetch(`https://dummyjson.com/products/category/${category}`)
            const data=await result.json();
            return{[category]: data.products}
          }
        ))
      const merged = results.reduce((acc, item) => ({ ...acc, ...item }), {})
        setProducts(merged)

      } catch (err) {
        console.error("error ", err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])
  if (loading) {
  return (
    
    <div className="loading_screen">
      <p>Loading....</p>
    </div>
  )
}

  if (error) {
    return (
      <div className="loading_screen">
        <p>Could not load products: {error}</p>
      </div>
    )
  }

  return (
    <div>
      
      <HeroSlider />
      
      {categories.map((category=>
        <SlideProduct key={category} data={products[category]} title={category}/>
      ))}
    </div>
  );
}

export default Home;
