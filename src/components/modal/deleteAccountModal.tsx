import React, { useState } from "react";
import CommonModal from "./CommonModal";
import { Form } from "react-bootstrap";
import { enqueueSnackbar } from "notistack";

export default function DeleteAccountModal({
  show,
  handleClose,
  handleDeleteAccount,
}: {
  show: boolean;
  handleClose: () => void;
  handleDeleteAccount: () => void;
}) {
  const [input, setInput] = useState("");
  const handleConfirm = () => {
    if (input !== "DELETE ME") {
      enqueueSnackbar("You must type DELETE ME to proceed", {
        variant: "error",
      });
      return;
    }
    handleDeleteAccount();
  };

  return (
    <CommonModal
      show={show}
      handleClose={handleClose}
      handleConfirm={handleConfirm}
      title="Delete Account"
      confirmButtonText="Delete My Account"
    >
      <h4 className="title red-title">Attention !!!</h4>
      <p className="subtitle mb-3">
        Deleting your account is permanent and cannot be undone. All your data,
        preferences, and saved content will be permanently removed. This action
        will remove your account from the Engage Beast Platform. If you really
        want to continue enter “DELETE ME” in given text box.
      </p>
      <div className="form-group">
        <Form.Control
          type="text"
          placeholder="DELETE ME"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="input-filled"
        />
      </div>
    </CommonModal>
  );
}
