import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";
import img4 from "../img/banner_Hero1.jpg";
import img5 from "../img/banner_Hero2.jpg";
import img6 from "../img/banner_Hero3.jpg";

function HeroSlider() {
  return (
    <>
      <div className="hero">
        <div className="container">
          <Swiper
            loop={true}
            slidesPerView={1}
            spaceBetween={30}
            pagination={{ clickable: true }}
            grabCursor={true}
            simulateTouch={true}
            modules={[Autoplay, Pagination]}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="content">
                <h4>Introducing The New</h4>
                <h3>
                  Microsoft Xbox
                  <br />
                  360 controller{" "}
                </h3>
                <p>Windows Xp/10/7/8/Ps3, Tv box</p>
                <Link to="/" className="btn">
                  Now
                </Link>
              </div>
              <img src={img4} alt="slid 1" />
            </SwiperSlide>
            <SwiperSlide>
              <div className="content">
                <h4>Introducing The New</h4>
                <h3>
                  Microsoft Xbox
                  <br />
                  360 controller{" "}
                </h3>
                <p>Windows Xp/10/7/8/Ps3, Tv box</p>
                <Link to="/" className="btn">
                  Now
                </Link>
              </div>
              <img src={img5}alt="slid 2" />
            </SwiperSlide>
            <SwiperSlide>
              <div className="content">
                <h4>Introducing The New</h4>
                <h3>
                  Microsoft Xbox
                  <br />
                  360 controller{" "}
                </h3>
                <p>Windows Xp/10/7/8/Ps3, Tv box</p>
                <Link to="/" className="btn">
                  Now
                </Link>
              </div>
              <img src={img6} alt="slid 3" />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default HeroSlider;
