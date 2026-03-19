import React from "react";
import modalStyle from "./modal.module.scss";
import CommonModal from "./CommonModal";
import moment from "moment";
import Image from "next/image";

type CancelSubscriptionModalProps = {
  data: any;
  nextBillingDate: any;
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function CancelSubscriptionModal({
  data,
  nextBillingDate,
  show,
  onClose,
  onConfirm,
}: CancelSubscriptionModalProps) {
  const planName = data?.name ?? "-";
  const nextRenewalDate = nextBillingDate
    ? moment(nextBillingDate).format("DD-MM-YYYY")
    : "-";
  return (
    <CommonModal
      show={show}
      handleClose={onClose}
      handleConfirm={onConfirm}
      title="Confirm Subscription Cancellation"
      confirmButtonText="Yes, Cancel Subscription"
      cancelButtonText="Don’t Cancel"
    >
      <>
        <div className={modalStyle.modalBodyNormal}>
          <p>
            You're about to cancel your current subscription<span>{planName}</span>
          </p>
        </div>
        <div className={modalStyle.modalBodyNormal}>
          <p>
            Your plan will remain active until<span>{nextRenewalDate}</span>,
            and you’ll continue to have access to all features until then.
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
            After {nextRenewalDate}, your account will automatically
            switch to the Free Plan, and any premium features will no longer be
            available.
          </span>
        </div>
        <div className={modalStyle.modalBodyNormal}>
          <p>Would you like to continue with the cancellation?</p>
        </div>
      </>
    </CommonModal>
  );
}
