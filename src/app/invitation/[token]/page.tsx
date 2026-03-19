"use client";
import React, { use } from "react";
import UserInvitation from "@/components/auth/invitation";

interface IParams {
  token: string;
}

export default function SetNewPasswordPage({
  params,
}: {
  params: Promise<IParams>;
}) {
  const { token } = use(params);
  return (
    <>
      <UserInvitation
        params={{
          token: token,
        }}
      />
    </>
  );
}
