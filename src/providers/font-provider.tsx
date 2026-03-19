import React from "react";
import { Instrument_Sans } from "next/font/google";

const instrumentsans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
});

export default function FontProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${instrumentsans.className}
      antialiased w-full h-full font-sans`}
    >
      {children}
    </div>
  );
}