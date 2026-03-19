import React from "react";
import Image from "next/image";
import authStyles from "../../../styles/auth.module.scss";

export default function MarqueCard() {
  return (
    <>
      {/* marque */}
      <div className={authStyles.marqueeBrand}>
        <p className={authStyles.marqueeTitle}>
          Trusted By 100,000+ Social Media Managers at
        </p>
        <div className={authStyles.marquee}>
          <div className={authStyles.track}>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/muszica.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>MuszicaLLC </span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/acme.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>The Acme</span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/circle.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>Circle Ventures</span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/volicity-9.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>V9 Corporations</span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/hex-lab.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>HexCodeLab</span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/muszica.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>MuszicaLLC </span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/acme.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>The Acme</span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/circle.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>Circle Ventures</span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/volicity-9.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>V9 Corporations</span>
            </div>
            <div className={authStyles.marqueeItem}>
              <Image
                src="/images/hex-lab.svg"
                alt="brand logo"
                width={24}
                height={24}
              />
              <span>HexCodeLab</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
