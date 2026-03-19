import React from "react";
import CommonModal from "./CommonModal";

export default function LogoutModal({
  show,
  handleClose,
  handleLogout,
}: {
  show: boolean;
  handleClose: () => void;
  handleLogout: () => void;
}) {
  return (
    <CommonModal
      show={show}
      handleClose={handleClose}
      handleConfirm={handleLogout}
      title="Logout Confirmation"
      description="Are you sure you want to Logout?"
      confirmButtonText="Confirm"
    />
  );
}
