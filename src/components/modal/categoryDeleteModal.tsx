import React from "react";
import CommonModal from "./CommonModal";

export default function DeleteCategoryModal({
  show,
  handleClose,
  handleDelete,
}: {
  show: boolean;
  handleClose: () => void;
  handleDelete: () => void;
}) {
  return (
    <CommonModal
      show={show}
      handleClose={handleClose}
      handleConfirm={handleDelete}
      title="Delete Category"
      description="Are you sure you want to Delete this category?"
      confirmButtonText="Yes, Delete"
    />
  );
}
