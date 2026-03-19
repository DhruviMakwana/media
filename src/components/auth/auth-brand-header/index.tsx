import React from "react";
import Link from "next/link";
import authStyles from "../../../styles/auth.module.scss";
import Image from "next/image";

type Props = {
  heading?: string;
  subheading?: string;
};

export default function AuthBrandHeader({
  heading = "Welcome to Engage Beast",
  subheading = "",
}: Props) {
  return (
    <>
      <Link href="#" className={authStyles.authLogo}>
        <Image src="/images/logo.svg" alt="logo" width={100} height={100} />
      </Link>
      <div className={authStyles.authTitle}>
        <h2>{heading}</h2>
        <p>{subheading}</p>
      </div>
    </>
  );
}
