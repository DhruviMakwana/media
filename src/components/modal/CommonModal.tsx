import React from "react";
import Image from "next/image";
import { Modal, Button } from "react-bootstrap";

type CommonModalProps = {
  show: boolean;
  handleClose: () => void;
  handleConfirm: () => void;
  title: string;
  description?: string;
  confirmButtonText: string;
  cancelButtonText?: string;
  iconClose?: string;
  confirmIcon?: string;
  children?: React.ReactNode;
  confirmDisabled?: boolean;
  confirmButtonClass?: string;
  cancelButtonClass?: string;
};

export default function CommonModal({
  show,
  handleClose,
  handleConfirm,
  title,
  description,
  confirmButtonText,
  cancelButtonText = "Cancel",
  iconClose = "/images/sidebar/icons/close-circle.svg",
  confirmIcon = "/images/sidebar/arrow-right-btn.svg",
  children,
  confirmDisabled = false,
  confirmButtonClass = "btn btn-theme modal-btn",
  cancelButtonClass = "btn btn-cancel modal-btn",
}: CommonModalProps) {
  return (
    <Modal show={show} onHide={handleClose} centered className="commonModal">
      <Modal.Header>
        <Modal.Title>{title}</Modal.Title>
        <Image
          src={iconClose}
          alt="close"
          width={24}
          height={24}
          onClick={handleClose}
          style={{ cursor: "pointer" }}
        />
      </Modal.Header>

      <Modal.Body>
        {description && <p className="subtitle">{description}</p>}
        {children}
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="primary"
          onClick={handleClose}
          className={cancelButtonClass}
        >
          {cancelButtonText}
        </Button>

        {handleConfirm && confirmButtonText && (
          <Button
            variant="primary"
            onClick={() => {
              console.log("clicked");
              handleConfirm();
            }}
            disabled={confirmDisabled}
            className={confirmButtonClass}
          >
            {confirmButtonText}
            {confirmIcon && (
              <Image
                src={confirmIcon}
                alt="right arrow"
                width={20}
                height={20}
              />
            )}
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
}
