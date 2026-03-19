"use client";
import React from 'react';
import Style from './style.module.scss';
import Image from 'next/image'// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from "swiper/modules";

// Import Swiper styles
import 'swiper/css';


const Client = () => {

  return (
    <div className={`${Style['client-section']} pt-100`}>
      <div className="cust-container">
        <div className={Style['section-top']}>
          <h2>
            Trusted By <span>100,000+</span> Social Media Managers at
          </h2>
        </div>
        <div className={Style['clients-slider']}>
 <Swiper
           modules={[Autoplay]}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: {
              slidesPerView: 2,
            },
            576: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 5,
            },
            1200: {
              slidesPerView: 7,
            },
          }}
        >

          <SwiperSlide>
            <div className={Style['item']}>
              <Image src="/images/landing-page/client-logo1.svg" width={48} height={48} alt="clients-logo1" />
              <p>Circle Ventures</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>

            <div className={Style['item']}>
              <Image src="/images/landing-page/Muszica-Logo.svg" width={48} height={48} alt="clients-logo1" />
              <p>Muszica LLC</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>

            <div className={Style['item']}>
              <Image src="/images/landing-page/Acme-Logo.svg" width={48} height={48} alt="clients-logo1" />
              <p>Acme Industries</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>

            <div className={Style['item']}>
              <Image src="/images/landing-page/V9-Logo.svg" width={48} height={48} alt="clients-logo1" />
              <p>V9 Corporations</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>

            <div className={Style['item']}>
              <Image src="/images/landing-page/HexCode-Logo.svg" width={48} height={48} alt="clients-logo1" />
              <p>HexCode Labs</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className={Style['item']}>
              <Image src="/images/landing-page/client-logo1.svg" width={48} height={48} alt="clients-logo1" />
              <p>Circle Ventures</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>

            <div className={Style['item']}>
              <Image src="/images/landing-page/Muszica-Logo.svg" width={48} height={48} alt="clients-logo1" />
              <p>Muszica LLC</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>

            <div className={Style['item']}>
              <Image src="/images/landing-page/Acme-Logo.svg" width={48} height={48} alt="clients-logo1" />
              <p>Acme Industries</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>

            <div className={Style['item']}>
              <Image src="/images/landing-page/V9-Logo.svg" width={48} height={48} alt="clients-logo1" />
              <p>V9 Corporations</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>

            <div className={Style['item']}>
              <Image src="/images/landing-page/HexCode-Logo.svg" width={48} height={48} alt="clients-logo1" />
              <p>HexCode Labs</p>
            </div>
          </SwiperSlide>
        </Swiper>
        </div>
       

        <div >




        </div>
      </div>
    </div>
  );
};

export default Client;
