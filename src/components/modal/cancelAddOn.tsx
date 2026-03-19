import React from "react";
import modalStyle from "./modal.module.scss";
import CommonModal from "./CommonModal";
import moment from "moment";
import Image from "next/image";

type CancelAddOnModalProps = {
  data: any;
  nextBillingDate: any;
  show: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function CancelAddOnModal({
  data,
  nextBillingDate,
  show,
  onClose,
  onConfirm,
}: CancelAddOnModalProps) {
  const planName = data?.plan_details?.name ?? "-";
  const nextRenewalDate = nextBillingDate
    ? moment(nextBillingDate).format("DD-MM-YYYY")
    : "-";
  return (
    <CommonModal
      show={show}
      handleClose={onClose}
      handleConfirm={onConfirm}
      title="Confirm Add-On Cancellation"
      confirmButtonText="Yes, Cancel Add-On"
      cancelButtonText="Don’t Cancel"
    >
      <>
        <div className={modalStyle.modalBodyNormal}>
          <p>
            You're about to cancel your<span>{planName}</span>
          </p>
        </div>
        <div className={modalStyle.modalBodyNormal}>
          <p>
            Your current Add-On will remain active until<span>{nextRenewalDate}</span>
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
            After {nextRenewalDate} your Add-On will be removed and
            you will not be able to add new accounts on top of your
            subscription.
          </span>
        </div>
        <div className={modalStyle.modalBodyNormal}>
          <p>Would you like to continue with the cancellation?</p>
        </div>
      </>
    </CommonModal>
  );
}
