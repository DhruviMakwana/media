import React, { Suspense, use } from "react";
import SubscriptionsOrderStatus from "@/components/account/subscription/subscription-order-status";
import Loader from "@/components/ui/loader/loader";


interface IParams {
  id: string;
}
export default function SubscriptionOrderSummaryPage({ params }: { params: Promise<IParams> }) {
  const { id } = use(params);
  return (
    <>
      <Suspense fallback={<Loader />}>
        <SubscriptionsOrderStatus params={{
          id: id
        }} title={"success"} />
      </Suspense>
    </>
  );
}
