import React, { useEffect, useMemo, useState } from "react";
import dashboardStyle from "../../../../styles/account.module.scss";
import { Button, Container } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
import { ROUTES } from "@/constants/appRoutes";
import { IUserProfile } from "@/types/account.types";
import { useAppSelector } from "@/store/hooks";
import CancelSubscriptionModal from "@/components/modal/cancelSubscription";
import { cancelSubscription } from "@/services/accountService";
import { enqueueSnackbar } from "notistack";

export default function DashboardHeder() {
  const user: IUserProfile = useAppSelector((state) => state.account);
  const subscriptionDetails = useAppSelector((state) => state.subscriptionPlan);
  const { nextBillingDate = "", subscriptionId = "" } = useMemo(() => {
    if (subscriptionDetails) {
      return {
        nextBillingDate: subscriptionDetails?.next_billing_date,
        subscriptionId: subscriptionDetails?.id,
      };
    }
    return {};
  }, [subscriptionDetails]);

  const [loading, setLoading] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const handleCancelClick = () => {
    setShowCancelModal(true);
  };
  const handleConfirmCancel = async () => {
    try {
      setLoading(true);

      const payload = {
        sub_id: subscriptionId,
      };

      const response = await cancelSubscription(payload);

      if (response) {
        enqueueSnackbar("Subscription cancelled successfully", {
          variant: "success",
        });
        setShowCancelModal(false);
      } else {
        enqueueSnackbar("Failed to cancel subscription", { variant: "error" });
      }
    } catch (error: any) {
      if (error?.success === false) {
        setShowCancelModal(false);
        enqueueSnackbar("Subscription already cancelled", {
          variant: "success",
        });
      } else {
        setShowCancelModal(false);
        enqueueSnackbar("Something went wrong", { variant: "error" });
      }
    } finally {
      setLoading(false);
    }
  };
  const handleCloseModal = () => {
    setShowCancelModal(false);
  };

  return (
    <>
      <>
        <div
          className={`${dashboardStyle.dashboardHeader} ${dashboardStyle.dashboardHeader2}`}
        >
          <Container fluid className="px-0">
            <div className={dashboardStyle.dashboardHeaderGroup}>
              <h2>
                <Link href="" className={dashboardStyle.dashboardHeaderArrow}>
                  <Image
                    src="/images/sidebar/icons/arrow-left.svg"
                    alt="arrow"
                    width={24}
                    height={24}
                  />
                </Link>
                My Subscriptions
              </h2>

              <div className="d-flex gap-3">
                {user?.subscription_details?.id != 0 && (
                  <Button
                    variant="primary"
                    size="sm"
                    className="btn btn-cancel"
                    onClick={handleCancelClick}
                  >
                    Cancel Subscription
                  </Button>
                )}
                <Link
                  href={ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION_PLAN_CHANGE}
                  className="btn btn-theme btn-sm btn-primary"
                >
                  {user?.subscription_details?.id != 0
                    ? "Change Plan"
                    : "Upgrade"}
                  <Image
                    src="/images/sidebar/arrow-right-btn.svg"
                    alt="right arrow"
                    width={20}
                    height={20}
                  />
                </Link>
              </div>
            </div>
          </Container>
        </div>
        <CancelSubscriptionModal
          data={subscriptionDetails?.plan_details}
          nextBillingDate={nextBillingDate}
          show={showCancelModal}
          onClose={handleCloseModal}
          onConfirm={handleConfirmCancel}
        />
      </>
    </>
  );
}
