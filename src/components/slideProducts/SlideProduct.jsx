// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import {Autoplay, Pagination, Navigation } from 'swiper/modules';
import Product from './Product';
import "./slideproduct.css";
function formatTitle(title) {
  return title
    .replace(/-/g, ' ')        
    .replace(/\b\w/g, (char) => char.toUpperCase()) 
}
function SlideProduct({data,title}) {
  return (
    <div className="slide_product slide">
      <div className="container">
        <div className="top_slide">
          <h2>{formatTitle(title)}</h2>
          <p>add bestselling products to weekly line up</p>
        </div>
      </div>
      <Swiper
       loop={data?.length >= 6}
       autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
      slidesPerView={5}
        pagination={{
          type: 'fraction',
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
       {data?.map((item) => (
  <SwiperSlide key={item.id}>
    <Product product={item} />
  </SwiperSlide>
))}
      </Swiper>
    </div>
  );
}

export default SlideProduct;
