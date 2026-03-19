"use client";
import React, { use } from "react";
import CreateNewPassword from "@/components/auth/create-new-password";

interface IParams {
  userId: string;
  token: string;
}

export default function SetNewPasswordPage({ params }: { params: Promise<IParams> }) {
  const { userId, token } = use(params);
  return (
    <>
      <CreateNewPassword params={{
        userId: userId,
        token: token
      }} />
    </>
  );
}
