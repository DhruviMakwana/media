"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { TextInput } from "@/components/ui/form/text-input";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { IForgotPasswordForm } from "@/types/auth.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordValidationSchema } from "@/lib/validators/auth.validator";
import { forgotPassword } from "@/services/authService";
import { ROUTES } from "@/constants/appRoutes";
import AuthShapes from "../auth-shapes";
import AuthShowcase from "../auth-showcase";
import AuthBrandHeader from "../auth-brand-header";
import authStyles from "../../../styles/auth.module.scss";
import Loader from "@/components/ui/loader/loader";
import { enqueueSnackbar } from "notistack";

export default function ForgotPassword() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordValidationSchema),
  });

  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = async (data: IForgotPasswordForm) => {
    try {
      setLoading(true);
      await forgotPassword(data?.email);
      await router.push(ROUTES.AUTH.FORGOT_PASSWORD_SUCCESS);
    } catch (error: any) {
      console.log(error);
      enqueueSnackbar(error.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <Loader />}
      <div className={authStyles.authSection}>
        <AuthShapes />

        <Container className={authStyles.authSectionContainer}>
          <Row className={authStyles.authSectionRow}>
            <Col xl={6} lg={6} md={12} className={authStyles.authColLeft}>
              <AuthShowcase />
            </Col>
            <Col xl={6} lg={6} md={12}>
              <div className={authStyles.authRight}>
                <div className={authStyles.authBox}>
                  <div className={authStyles.backToLogin}>
                    <Link
                      href={ROUTES.AUTH.LOGIN}
                      className={authStyles.backBtn}
                    >
                      <Image
                        src="/images/back-icon.svg"
                        alt="back icon"
                        width={12}
                        height={12}
                      />
                      Back to Login
                    </Link>
                  </div>
                  <AuthBrandHeader
                    subheading="Enter your registered email address to receive password reset instructions"
                    heading="Forgot Your Password?"
                  />
                  <Form
                    className={`${authStyles.authForm} ${authStyles.authFormFP} `}
                    onSubmit={handleSubmit(onSubmit)}
                  >
                    <div className={authStyles.authFormRow}>
                      <Row className="g-3">
                        <Col lg={12}>
                          <TextInput
                            label="Email Address"
                            type="email"
                            placeholder="Enter Email address here"
                            className="input-filled"
                            register={register("email")}
                            error={errors.email}
                          />
                        </Col>
                      </Row>
                    </div>
                    <div className={authStyles.authBtnGroup}>
                      <Button
                        type="submit"
                        variant="primary"
                        className="btn btn-theme"
                      >
                        Continue
                      </Button>
                    </div>
                  </Form>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
