"use client";
import Verifications from "@/components/auth/verification";
import Loader from "@/components/ui/loader/loader";
import React, { Suspense, use } from "react";

interface IParams {
  token: string;
}

export default function VerificationPage({ params }: { params: Promise<IParams> }) {
  const { token } = use(params);
  return (
    <>
      <Suspense fallback={<Loader />}>
        <Verifications params={{
        token: token
      }} />
      </Suspense>
    </>
  );
}
