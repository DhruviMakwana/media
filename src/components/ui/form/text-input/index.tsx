// components/form/TextInput.tsx
"use client";

import { Form } from "react-bootstrap";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type Props = {
  label?: string;
  type?: string;
  placeholder?: string;
  className?: string;
  error?: FieldError;
  register?: UseFormRegisterReturn;
  disabled?: boolean;
};

export const TextInput = ({
  label = "",
  type = "text",
  placeholder = "",
  className = "",
  error = undefined,
  register = undefined,
  disabled = false,
}: Props) => {
  return (
    <div className="form-group">
      {label && <Form.Label>{label}</Form.Label>}
      <Form.Control
        type={type}
        placeholder={placeholder}
        className={className}
        {...register}
        disabled={disabled}
      />
      {error?.message && (
        <Form.Text className="text-danger">{error.message}</Form.Text>
      )}
    </div>
  );
};
