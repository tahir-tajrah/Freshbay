import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import './aboutsec3.css'
import 'swiper/css'
import Image1 from '../../assets/client-1.png'
import Image2 from '../../assets/client-2.png'
import Image3 from '../../assets/client-3.png'
import Image4 from '../../assets/client-4.png'
import Image5 from '../../assets/client-5.png'

const aboutsec3 = () => {
  return (
    <div className='imgSlider'>
      <Swiper
        modules={[Autoplay]}
        autoplay={{delay: 3000}}
        loop={true}
        slidesPerView={4}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          480: {
            slidesPerView: 2,
          },
          768: {
            slidesPerView: 3,
          },
          1024: {
            slidesPerView: 4,
          },
      }}
      >
        <SwiperSlide>
            <img src={Image1} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={Image2} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={Image3} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={Image4} alt="" />
        </SwiperSlide>
        <SwiperSlide>
            <img src={Image5} alt="" />
        </SwiperSlide>

      </Swiper>
    </div>
  )
}

export default aboutsec3
