"use client";
import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enqueueSnackbar } from "notistack";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import AuthShapes from "../auth-shapes";
import AuthShowcase from "../auth-showcase";
import AuthBrandHeader from "../auth-brand-header";
import Loader from "@/components/ui/loader/loader";
import { PasswordInput } from "@/components/ui/form/password-input";
import { IResetPasswordForm } from "@/types/auth.types";
import { resetPasswordValidationSchema } from "@/lib/validators/auth.validator";
import {
  resetPassword,
  verifyResetPasswordToken,
} from "@/services/authService";
import authStyles from "../../../styles/auth.module.scss";
import { ROUTES } from "@/constants/appRoutes";
import Link from "next/link";
import Image from "next/image";

interface IParams {
  userId: string;
  token: string;
}

export default function CreateNewPassword({ params }: { params: IParams }) {
  const router = useRouter();
  const { userId = "", token = "" } = params;

  const [isTokenValid, setIsTokenValid] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IResetPasswordForm>({
    resolver: zodResolver(resetPasswordValidationSchema),
  });

  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = async (data: IResetPasswordForm) => {
    try {
      setLoading(true);
      const response = await resetPassword(userId, token, data);
      if (response) {
        enqueueSnackbar("Your password has been updated successfully. Please login to continue", { variant: "success" });
        // await router.push(ROUTES.AUTH.LOGIN);
        window.location.href = ROUTES.AUTH.LOGIN;
      }
    } catch (error: any) {
      console.log(error);
      enqueueSnackbar(error.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const verifyToken = useCallback(async () => {
    if (!userId || !token) return;
    try {
      await verifyResetPasswordToken(userId, token);
      setIsTokenValid(true);
    } catch (error) {
      console.log(error);
      enqueueSnackbar(error?.message, { variant: "error" });
      setTimeout(()=>{
        // await router.push(ROUTES.AUTH.LOGIN);
        window.location.href = ROUTES.AUTH.LOGIN;
      }, 1000);
    }
  }, [userId, token]);

  useEffect(() => {
    verifyToken();
  }, [verifyToken]);

  // if (!userId || !token || !isTokenValid) return <Loader />;

  return (
    <>
      {loading || !userId || !token || !isTokenValid && <Loader />}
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
                    subheading="Please enter your registered email address. So we can send you password reset instructions."
                    heading="Set Your New Password"
                  />
                  <Form
                    className={`${authStyles.authForm} ${authStyles.authFormFP} `}
                    onSubmit={handleSubmit(onSubmit)}
                  >
                    <div className={authStyles.authFormRow}>
                      <Row className="g-3">
                        <Col lg={12}>
                          <PasswordInput
                            label="Password"
                            placeholder="Enter Password here"
                            className="input-filled"
                            register={register("new_password1")}
                            error={errors?.new_password1}
                          />
                        </Col>
                        <Col lg={12}>
                          <PasswordInput
                            label="Repeat Your Password"
                            placeholder="Re-Enter Password here"
                            className="input-filled"
                            register={register("new_password2")}
                            error={errors?.new_password2}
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
