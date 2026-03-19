import React from "react";
import modalStyle from "./modal.module.scss";
import Image from "next/image";
import CommonModal from "./CommonModal";
import moment from "moment";

type ChangePlanModalProps = {
  data: any;
  newPlan: any;
  nextBillingDate: any;
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function ChangePlanModal({
  data,
  newPlan,
  nextBillingDate,
  show,
  onClose,
  onConfirm,
}: ChangePlanModalProps) {
  const currentPlan = data?.name ?? "-";
  const newPlanName = newPlan?.name ?? "-";

  const currentAmount = parseFloat(data?.amount ?? 0);
  const newAmount = parseFloat(newPlan?.amount ?? 0);
  const currentInterval = data?.duration_unit ?? "month";
  const newInterval = newPlan?.duration_unit ?? "month";

  const isUpgrade =
    (currentInterval === "month" && newInterval === "year") ||
    (currentInterval === newInterval && newAmount > currentAmount);

  const isDowngrade =
    !isUpgrade &&
    ((currentInterval === "year" && newInterval === "month") ||
      (currentInterval === newInterval && newAmount < currentAmount));

  const isSamePlan =
    !isUpgrade &&
    !isDowngrade &&
    currentInterval === newInterval &&
    currentAmount === newAmount &&
    currentPlan === newPlanName;

  const expiryDate = nextBillingDate
    ? moment(nextBillingDate).format("Do MMMM YYYY")
    : "-";

  const effectiveDate = nextBillingDate
    ? moment(nextBillingDate).add(1, "day").format("Do MMMM YYYY")
    : "-";

  const title = isUpgrade
    ? "Confirm Subscription Upgrade"
    : isDowngrade
    ? "Confirm Subscription Downgrade"
    : "You're Already on This Plan";

  return (
    <CommonModal
      show={show}
      handleClose={onClose}
      handleConfirm={isSamePlan ? undefined : onConfirm}
      title={title}
      confirmButtonText={isSamePlan ? "" : "Confirm"}
      cancelButtonText="Cancel"
    >
      {isDowngrade && (
        <>
          <div className={modalStyle.modalBodyText}>
            <p>Your Current Plan:</p>
            <span>{currentPlan}</span>
          </div>

          <div className={modalStyle.modalBodyText}>
            <p>Your New Plan:</p>
            <span>{newPlanName}</span>
          </div>

          <div className={modalStyle.modalBodyNormal}>
            <p>
              Your current plan will remain active until{" "}
              <span>{expiryDate}</span>
            </p>
          </div>

          <div className={modalStyle.modalBodyNormal}>
            <p>
              The downgrade will take effect on <span>{effectiveDate}</span>,
              and you will be moved to the {newPlanName} with updated features
              and limits.
            </p>
          </div>

          <div className="modalAlertBox">
            <Image
              src="/images/account/modal-alert.svg"
              alt="Alert Icon"
              className="modalAlertIcon"
              width={24}
              height={24}
            />
            <span>
              Some features available in your current plan may no longer be
              accessible after the downgrade.
            </span>
          </div>
        </>
      )}

      {isUpgrade && (
        <>
          <div className={modalStyle.modalBodyNormal}>
            <p>
              You are about to upgrade from <span>{currentPlan}</span> to{" "}
              <span>{newPlanName}</span>
            </p>
          </div>
          <div className={modalStyle.modalBodyNormal}>
            <p>
              Your new plan will take effect immediately, and the additional
              features and limits will be available right away.
            </p>
          </div>
          <div className={modalStyle.modalBodyNormal}>
            <p>
              A prorated charge will be applied based on the remaining days in
              your current billing cycle.
            </p>
          </div>
        </>
      )}

      {isSamePlan && (
        <div className={modalStyle.modalBodyNormal}>
          <p>
            You are already subscribed to the <strong>{currentPlan}</strong>{" "}
            plan.
          </p>
          <p>No changes will be made.</p>
        </div>
      )}
    </CommonModal>
  );
}
