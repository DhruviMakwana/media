import React from "react";
import Image from "next/image";
import authStyles from "../../../styles/auth.module.scss";

export default function TestimonialCard() {
  return (
    <>
      {/* Testimonial card */}
      <div className={authStyles.reviewCard}>
        <div className={authStyles.reviewStar}>
          <Image
            src="/images/star.svg"
            alt="review star"
            width={32}
            height={32}
          />
          <Image
            src="/images/star.svg"
            alt="review star"
            width={32}
            height={32}
          />
          <Image
            src="/images/star.svg"
            alt="review star"
            width={32}
            height={32}
          />
          <Image
            src="/images/star.svg"
            alt="review star"
            width={32}
            height={32}
          />
          <Image
            src="/images/star.svg"
            alt="review star"
            width={32}
            height={32}
          />
        </div>
        <h5 className={`${authStyles.reviewTitle} h5`}>
          It is a Life SAVER Tool !!!
        </h5>
        <p className={authStyles.reviewDec}>
          Engage Beast has transformed the way I manage my social media! The
          user-friendly interface makes scheduling posts a breeze, and the
          analytics tools provide invaluable insights into my audience
          engagement. I love how it streamlines my workflow, allowing me to
          focus on creating great content. Highly recommend it to anyone looking
          to elevate their social media game!
        </p>
        <div className={authStyles.reviewDetails}>
          <Image src="/images/avatar.png" alt="avatar" width={58} height={58} />
          <div className={authStyles.reviewName}>
            <p>John Doe</p>
            <span>Social Media Head @ MI6</span>
          </div>
        </div>
      </div>
    </>
  );
}
