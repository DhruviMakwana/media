import React from "react";
import dashboardStyle from "@/styles/account.module.scss";
import LinkedPlatformEmpty from "./linked-platform-empty";
import DashboardHeaderBreadCrumb from "@/components/dashboard/dashboardHeaderBreadcrumb";
import { ROUTES } from "@/constants/appRoutes";

export default function LinkedPlatformNew() {
  return (
    <section className={dashboardStyle.dashboardSection}>
      <DashboardHeaderBreadCrumb
        title="Add New Account"
        backUrl={ROUTES.ACCOUNT_ROUTES.LINKED_PLATFORMS}
        path={[
          { label: "Account", href: ROUTES.ACCOUNT_ROUTES.LINKED_PLATFORMS },
          {
            label: "Linked Platforms",
            href: ROUTES.ACCOUNT_ROUTES.LINKED_PLATFORMS,
          },
        ]}
      />
      <LinkedPlatformEmpty
        title="Bring all your social accounts together."
        subtitle="Choose a service from listed below to 
connect it to Engage Beast"
      />
    </section>
  );
}
