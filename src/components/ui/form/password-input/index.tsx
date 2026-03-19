// components/form/TextInput.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { Form } from "react-bootstrap";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type Props = {
  label?: string;
  type?: string;
  placeholder?: string;
  className?: string;
  error?: FieldError;
  register?: UseFormRegisterReturn;
};

export const PasswordInput = ({
  label = "",
  placeholder = "",
  className = "",
  error = undefined,
  register = undefined,
}: Props) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const togglePassword = () => setShowPassword(!showPassword);
  return (
    <div className="form-group">
      {label && <Form.Label>{label}</Form.Label>}
      <div className="input-group-password">
        <Form.Control
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          className={className}
          {...register}
        />
        <div className="inputPassword" onClick={togglePassword}>
          {showPassword ? (
            <Image
              src="/images/eye-slash.svg"
              alt="hide password"
              width={10}
              height={10}
            />
          ) : (
            <Image
              src="/images/eye.svg"
              alt="show password"
              width={10}
              height={10}
            />
          )}
        </div>
      </div>
      <Form.Text className="text-danger">{error?.message}</Form.Text>
    </div>
  );
};
