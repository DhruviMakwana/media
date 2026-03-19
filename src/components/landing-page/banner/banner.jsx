import React from "react";
import style from './style.module.scss'
import Image from 'next/image'


const Banner = () => {
  return (
    <>
      <div className={style["banner"]}>
        <div className={style["banner-top"]}>
          <div className="container" style={{ position: "relative" }}>
            <div className={style["banner-text"]}>
              <h1>Streamline Your <span>Social Media</span> with <span>Engage Beast AI</span></h1>
              <p>Engage Beast has transformed the way I manage my social media! The user-friendly interface makes scheduling posts a breeze</p>
            </div>
             <div className={style['social-img']}>
              <a href="#" className={`${style['animation-icon']} ${style['one']}`}><Image src="/images/landing-page/banner-gmb.svg" width={24} height={24} alt="banner-gmb" /></a>
              <a href="#" className={`${style['animation-icon']} ${style['two']}`}><Image src="/images/landing-page/banner-messenger.svg" width={24} height={24} alt="banner-messenger" /></a>
              <a href="#" className={`${style['animation-icon']} ${style['three']}`}><Image src="/images/landing-page/banner-fb.svg" width={24} height={24} alt="banner-fb" /></a>
              <a href="#" className={`${style['animation-icon']} ${style['four']}`}><Image src="/images/landing-page/banner-insta.svg" width={24} height={24} alt="banner-insta" /></a>                                           
            </div>
          </div>
           
        </div>
        {/* marquee start */}
        <div className={style['marquee-section']}>
        <div className={style['marquee-slider']}>
          <div className={style['marquee-track']}>
            <div className={style['marquee-details']}>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/link-marquee.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/whats-marquee.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/fb-marquee.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/messenger-marquee.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/insta-icon.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>                                         
            </div>
          </div>

        </div>
        <div className={`${style['marquee-slider']} ${style['marquee-right']}`}>
          <div className={style['marquee-track']}>
            <div className={style['marquee-details']}>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/link-marquee.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/whats-marquee.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/insta-icon.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/fb-marquee.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>
              <div className={style['card']}>
                <div className={style['card-top']}>
                  <div className={style['card-top-left']}>
                    <Image src="/images/landing-page/messenger-marquee.svg" width={18} height={18} alt="Picture of the author" />
                    <h3>/ jeremylevy</h3>
                  </div>
                  <span className={style['red-circle']}></span>
                </div>
                <div className={style['card-middle']}>
                  <p>When will the contract be sent?</p>
                </div>
                <div className={style['card-btm']}>
                  <span className={style['message']}>Message</span>
                  <p>05 Mins Ago</p>
                </div>
              </div>                                         
            </div>
          </div>

        </div>
        </div>
      
        {/* marquee end */}
          <div className={`${style['social-img']} ${style['social-img-btm']} ` }>
              <a href="#" className={`${style['animation-icon']} ${style['five']}`}><Image src="/images/landing-page/banner-whatsapp.svg" width={24} height={24} alt="banner-whatsapp" /></a>
              <a href="#" className={`${style['animation-icon']} ${style['six']}`}><Image src="/images/landing-page/banner-linkdin.svg" width={24} height={24} alt="banner-linkedin" /></a>
          </div>
      </div>
    </>
  );
};

export default Banner;
