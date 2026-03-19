"use client";
import ConnectedAccounts from "./connected-accounts";
import dashboardStyle from "@/styles/account.module.scss";
import LinkedPlatformHeader from "./linked-platform-header";
import { useState } from "react";

export default function LinkedPlatform() {
  const [accounts, setAccounts] = useState<any>([]);

  return (
    <>
      <section className={dashboardStyle.dashboardSection}>
        <LinkedPlatformHeader isNew={accounts?.length} />
        <ConnectedAccounts setAccounts={setAccounts} />
      </section>
    </>
  );
}
