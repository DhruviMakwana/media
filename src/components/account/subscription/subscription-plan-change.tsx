"use client";
import React, { useState } from "react";
import { Container, Tabs, Tab } from "react-bootstrap";
import dashboardStyle from "../../../styles/account.module.scss";
import subscriptionStyle from "../../../styles/dbSubscription.module.scss";
import PriceCard from "./price-card/priceCard";
import DashboardHeaderBreadCrumb from "@/components/dashboard/dashboardHeaderBreadcrumb";
import { ROUTES } from "@/constants/appRoutes";

export default function SubscriptionsPlanChange() {
  const [activeTab, setActiveTab] = useState("monthly");

  return (
    <section className={`${dashboardStyle.dashboardSection}`}>
      <DashboardHeaderBreadCrumb
        title="Change Plan"
        backUrl={ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION}
        path={[
          { label: "Account", href: ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION },
          {
            label: "My Subscriptions",
            href: ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION,
          },
        ]}
      />
      <div className={`${dashboardStyle.dashboardContent} p-0`}>
        <Container fluid className="px-0">
          <div className={subscriptionStyle.susbcriptiontab}>
            <h5>Select Plan type</h5>
          </div>
          <Tabs
            activeKey={activeTab}
            onSelect={(k) => setActiveTab(k ?? "monthly")}
            id="controlled-tab-example"
            className={`${subscriptionStyle.subscriptionTabList} landing-tab-list`}
          >
            <Tab eventKey="monthly" title="Monthly" />
            <Tab eventKey="yearly" title="Yearly" />
          </Tabs>

          <div className={subscriptionStyle.subscriptionPlanChangeMain}>
            <PriceCard type={activeTab} />
          </div>
        </Container>
      </div>
    </section>
  );
}
