import React from "react";
import TestimonialCard from "./testimonialCard";
import MarqueCard from "./marqueCard";
import authStyles from "../../../styles/auth.module.scss";

export default function AuthShowcase() {
  return (
    <div className={authStyles.authLeft}>
      {/* Testimonial card */}
      <TestimonialCard />
      {/* Marque Card*/}
      <MarqueCard />
    </div>
  );
}
