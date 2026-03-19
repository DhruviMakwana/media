"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { ILoginForm } from "@/types/auth.types";
import { loginValidationSchema } from "@/lib/validators/auth.validator";
import { TextInput } from "@/components/ui/form/text-input";
import { PasswordInput } from "@/components/ui/form/password-input";
import { fetchProviders, loginUser } from "@/services/authService";
import AuthShapes from "../auth-shapes";
import AuthShowcase from "../auth-showcase";
import AuthBrandHeader from "../auth-brand-header";
import authStyles from "../../../styles/auth.module.scss";
import Loader from "@/components/ui/loader/loader";
import { ROUTES } from "@/constants/appRoutes";
import { enqueueSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import { encodeBase64 } from "@/lib/utils/encoder";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import { clearCookies, setCookie } from "@/lib/utils/cookies";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ILoginForm>({
    resolver: zodResolver(loginValidationSchema),
  });

  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(false);
  const [providers, setProviders] = useState("");
  const onSubmit = async (data: ILoginForm) => {
    try {
      setLoading(true);
      const response = await loginUser(data);
      if (response) {
        setCredentials(response);
        enqueueSnackbar("You've successfully logged in", {
          variant: "success",
        });
        await router.push(ROUTES.DASHBOARD);
      }
    } catch (error: any) {
      console.log(error);
      if (error?.is_verification_required) {
        await router.push(
          `${ROUTES.AUTH.VERIFICATION}/${encodeBase64(data.email)}`
        );
      } else {
        enqueueSnackbar(error.message, { variant: "error" });
      }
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

  const setCredentials = (data: any) => {
    if (!data) return;
    clearCookies();
    setCookie(STORAGE_KEYS.ACCESS_TOKEN, data?.access || "");
    setCookie(STORAGE_KEYS.REFRESH_TOKEN, data?.refresh || "");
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
                  <AuthBrandHeader subheading="Please login to continue using engage beast" />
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
                    className={authStyles.authForm}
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
                            error={errors?.email}
                          />
                        </Col>
                        <Col lg={12}>
                          <PasswordInput
                            label="Password"
                            placeholder="Enter Password here"
                            className="input-filled"
                            register={register("password")}
                            error={errors?.password}
                          />
                        </Col>
                      </Row>
                    </div>
                    <div className={authStyles.authBtnGroup}>
                      <Button
                        variant="link"
                        className={authStyles.forgotPasswordLink}
                        href={ROUTES.AUTH.FORGOT_PASSWORD}
                      >
                        Forgot Password?
                      </Button>
                      <Button
                        variant="primary"
                        className="btn btn-theme"
                        type="submit"
                      >
                        Login
                      </Button>
                    </div>
                  </Form>
                </div>
                <div className={authStyles.joinBox}>
                  <p>Not a Member Yet?</p>
                  <Link href={ROUTES.AUTH.SIGNUP} className="btn-text">
                    Click Here to Join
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
