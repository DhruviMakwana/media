"use client";
import React, { useEffect, useState } from "react";
import authStyles from "../../../styles/auth.module.scss";
import Link from "next/link";
import Image from "next/image";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { TextInput } from "@/components/ui/form/text-input";
import { PasswordInput } from "@/components/ui/form/password-input";
import AuthShowcase from "../auth-showcase";
import AuthShapes from "../auth-shapes";
import AuthBrandHeader from "../auth-brand-header";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "@/lib/validators/auth.validator";
import { ISignUpForm } from "@/types/auth.types";
import { fetchProviders, signUpUser } from "@/services/authService";
import { useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import Loader from "@/components/ui/loader/loader";
import { ROUTES } from "@/constants/appRoutes";
import { encodeBase64 } from "@/lib/utils/encoder";

export default function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ISignUpForm>({
    resolver: zodResolver(signupSchema),
  });
  const router = useRouter();
  console.log("errors", errors);

  const [loading, setLoading] = useState<boolean>(false);
  const [providers, setProviders] = useState("");

  const onSubmit = async (data: ISignUpForm) => {
    try {
      setLoading(true);
      const response = await signUpUser(data);
      console.log("Registration successful:", response);
      if (response) {
        // enqueueSnackbar("Registration successful", { variant: "success" });
        router.push(`${ROUTES.AUTH.VERIFICATION}/${encodeBase64(data.email)}`);
      }
    } catch (error: any) {
      enqueueSnackbar(error.message, { variant: "error" });
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const getProviders = async () => {
    try {
      const response = await fetchProviders();
      const googleProvider = response?.data?.find(
        (p: any) => p.id === "google"
      );
      setProviders(googleProvider?.login_url || null);
      return response;
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getProviders();
  }, []);
  const postAPI = async (url: string) => {
    window.location.href = url;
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
                  <AuthBrandHeader subheading="Please sign-up to continue using Engage Beast." />
                  <div className={authStyles.continueBox}>
                    <p>Continue with</p>
                    <Button
                      onClick={() => postAPI(providers)}
                      className={authStyles.googleBtn}
                    >
                      <Image
                        src="/images/google-icon.svg"
                        alt="right arrow"
                        width={20}
                        height={20}
                      />
                      <span>Google</span>
                    </Button>
                  </div>
                  <div className={authStyles.authDivider}>
                    <p className={authStyles.dividerLine}>or</p>
                  </div>
                  <Form
                    onSubmit={handleSubmit(onSubmit)}
                    className={authStyles.authForm}
                  >
                    <div className={authStyles.authFormRow}>
                      <Row className="g-3">
                        <Col lg={12}>
                          <TextInput
                            label="First Name"
                            type="text"
                            placeholder="Enter First Name here"
                            className="input-filled"
                            register={register("first_name")}
                            error={errors.first_name}
                          />
                        </Col>
                        <Col lg={12}>
                          <TextInput
                            label="Last Name"
                            type="text"
                            placeholder="Enter Last Name here"
                            className="input-filled"
                            register={register("last_name")}
                            error={errors.last_name}
                          />
                        </Col>
                        <Col lg={12}>
                          <TextInput
                            label="Email Address"
                            type="text"
                            placeholder="Enter Email address here"
                            className="input-filled"
                            register={register("email")}
                            error={errors.email}
                          />
                        </Col>
                        <Col lg={12}>
                          <PasswordInput
                            label="Password"
                            placeholder="Enter Password here"
                            className="input-filled"
                            register={register("password")}
                            error={errors.password}
                          />
                        </Col>
                        <Col lg={12}>
                          <PasswordInput
                            label="Repeat Your Password"
                            placeholder="Re-Enter Password here"
                            className="input-filled"
                            register={register("confirm_password")}
                            error={errors.confirm_password}
                          />
                        </Col>
                      </Row>
                    </div>
                    <div className={authStyles.authBtnGroup}>
                      {/* <Button
                        variant="link"
                        className={authStyles.forgotPasswordLink}
                      >
                        Forgot Password?
                      </Button> */}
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
                <div className={authStyles.joinBox}>
                  <p>Already a Member?</p>
                  <Link href={ROUTES.AUTH.LOGIN} className="btn-text">
                    Click Here to Login
                    <Image
                      src="/images/arrow-right.svg"
                      alt="right arrow"
                      width={24}
                      height={24}
                    />
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
