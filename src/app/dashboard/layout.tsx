import React from "react";
import MainSidebar from "@/components/sidebar/mainSidebar";
import sidebarStyle from "@/components/sidebar/sidebar.module.scss";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className={sidebarStyle.dashboard}>
        <MainSidebar />
        {children}
      </div>
    </>
  );
}
