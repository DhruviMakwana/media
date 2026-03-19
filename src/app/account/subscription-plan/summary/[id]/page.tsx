import React, { Suspense, use } from "react";
import SubscriptionsOrderSummary from "@/components/account/subscription/subscription-order-summary";
import Loader from "@/components/ui/loader/loader";

interface IParams {
  id: string;
}
export default function SubscriptionOrderSummaryPage({ params }: { params: Promise<IParams> }) {
   const { id } = use(params);
  return (
    <>
      <Suspense fallback={<Loader />}>
        <SubscriptionsOrderSummary params={{
        id: id
      }} />
      </Suspense>
    </>
  );
}

