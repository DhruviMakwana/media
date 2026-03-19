import Image from "next/image";
import React from "react";
import authStyles from "../../../styles/auth.module.scss";

export default function AuthShapes() {
  return (
    <>
      {/* shapes */}
      <div className={authStyles.authShapeTop}>
        <Image
          src="/images/auth-shape-top.svg"
          alt="auth background"
          width={394}
          height={1446}
          className={authStyles.authShapeImg}
        />
      </div>
      <div className={authStyles.authShapeBottom}>
        <Image
          src="/images/auth-shape-bottom.svg"
          alt="auth background"
          width={905.4893188476562}
          height={1024}
          className={authStyles.authShapeImg}
        />
      </div>
      {/* shapes */}
    </>
  );
}
