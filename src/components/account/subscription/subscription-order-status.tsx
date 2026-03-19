"use client";
import React from "react";
import dashboardStyle from "../../../styles/account.module.scss";
import { Container } from "react-bootstrap";
import OrderSuccess from "./order-success/orderSuccess";
import DashboardHeaderBreadCrumb from "@/components/dashboard/dashboardHeaderBreadcrumb";
import { ROUTES } from "@/constants/appRoutes";

export default function SubscriptionsOrderStatus({ params, title }: any) {
  return (
    <>
      <section className={`${dashboardStyle.dashboardSection}`}>
        <DashboardHeaderBreadCrumb
          title="Order Summary"
          backUrl={ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION}
          path={[
            {
              label: "My Subscriptions",
              href: ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION,
            },
            {
              label: "Change Plan",
              href: ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION_PLAN_CHANGE,
            },
          ]}
        />
        <div className={`${dashboardStyle.dashboardContent} p-0`}>
          <Container fluid className="px-0">
            {/* <OrderSummary /> */}
            <OrderSuccess id={params?.id} title={title} />
          </Container>
        </div>
      </section>
    </>
  );
}
