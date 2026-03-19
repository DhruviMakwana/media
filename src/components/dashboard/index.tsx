"use client";
import React from "react";
import Loader from "../ui/loader/loader";
import { useUserAccount } from "@/hooks/api/useUserAccount";
import { IUserProfile } from "@/types/account.types";

export default function Dashboard() {

  const { user, loading }: { user: IUserProfile, loading: any } = useUserAccount();


  return (
    <>
      {loading?.user && <Loader />}
      <div className="text-center py-5 w-100">
        <h2>Dashboard</h2>
        {user?.id && (
          <h2>
            Welcome, {user?.first_name} {user?.last_name}
          </h2>
        )}
      </div>
    </>
  );
}
