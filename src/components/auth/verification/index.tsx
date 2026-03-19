"use client";
import React, { useEffect, useRef, useState } from "react";
import authStyles from "../../../styles/auth.module.scss";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import AuthShapes from "../auth-shapes";
import AuthShowcase from "../auth-showcase";
import AuthBrandHeader from "../auth-brand-header";
import { resendOtp, verifyOtp } from "@/services/authService";
import Loader from "@/components/ui/loader/loader";
import { enqueueSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/appRoutes";
import { decodeBase64 } from "@/lib/utils/encoder";

interface IParams {
  token: string;
}

export default function Verifications({ params }: { params: IParams }) {
  const router = useRouter();

  const { token = "" } = params;
  const email = decodeBase64(token);

  const otpRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^[0-9]$/.test(value) && index < otpRefs.length - 1) {
      otpRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      otpRefs[index - 1].current.focus();
    }
    if (!/[0-9]/.test(e.key) && e.key !== "Backspace") {
      e.preventDefault(); // Block non-numeric input
    }
  };
  const [timeLeft, setTimeLeft] = useState(30);
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const onSubmit = async (e: any) => {
    e.preventDefault();
    try {
      setLoading(true);
      const otp = otpRefs.map((ref) => ref.current?.value).join("");
      if (otp.length < 4) {
        alert("Please enter a valid 4-digit OTP");
        return;
      }
      const data = {
        email: email ?? "",
        otp,
        extra_key: "registration",
      };
      console.log("sss", data);
      await verifyOtp(data);
      enqueueSnackbar("OTP verified successfully", { variant: "success" });
      await router.push(ROUTES.AUTH.LOGIN);
    } catch (error: any) {
      console.log(error);
      enqueueSnackbar(error?.message || "Something went wrong", {
        variant: "error",
      });
      clearOtp();
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      if (!email) {
        enqueueSnackbar("Email not found for resending OTP", {
          variant: "error",
        });
        return;
      }
      setLoading(true);
      const data = {
        email: email ?? "",
        extra_key: "registration",
      };
      const response = await resendOtp(data);
      if (response) {
        enqueueSnackbar("OTP has been sent to your registered email", {
          variant: "success",
        });
        clearOtp();
      }

      setTimeLeft(30);
    } catch (error) {
      console.error("Error resending OTP:", error);
      enqueueSnackbar(error?.message || "Something went wrong", {
        variant: "error",
      });
      clearOtp();
    } finally {
      setLoading(false);
    }
  };

  function clearOtp() {
    otpRefs.forEach((ref) => {
      if (ref.current) ref.current.value = "";
    });

    if (otpRefs[0].current) otpRefs[0].current.focus();
  }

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
                  <AuthBrandHeader
                    heading="One Last Step"
                    subheading="Please enter the One Time Password we sent you on your email address. Check your spam folder if you can’t find the mail"
                  />
                  <div
                    className={`${authStyles.authForm} ${authStyles.authFormFP} `}
                  >
                    <div className={authStyles.authFormRow}>
                      <Row className="g-3 justify-content-center">
                        <Col xs={12}>
                          <div className={authStyles.otpGroup}>
                            {otpRefs.map((ref, i) => (
                              <Form.Control
                                key={i}
                                type="text"
                                maxLength={1}
                                ref={otpRefs[i]}
                                className={`${authStyles.otpInput} input-outline`}
                                onChange={(e) => handleChange(e, i)}
                                onKeyDown={(e) => handleKeyDown(e, i)}
                              />
                            ))}
                          </div>
                        </Col>
                      </Row>
                    </div>
                    <div
                      className={`${authStyles.authBtnGroup} justify-content-between`}
                    >
                      <div
                        className={`${authStyles.authBtnChild} d-flex align-items-center`}
                      >
                        <Button
                          variant="link"
                          className={`${authStyles.forgotPasswordLink} ${authStyles.resendLink}`}
                          href="#"
                          disabled={timeLeft > 0}
                          onClick={(e) => {
                            e.preventDefault();
                            if (timeLeft === 0) handleResendOtp();
                          }}
                        >
                          Resend OTP?
                        </Button>
                        {timeLeft > 0 && (
                          <span className={authStyles.resendTimer}>
                            ({String(timeLeft).padStart(2, "0")} Secs)
                          </span>
                        )}
                      </div>
                      <Button
                        onClick={(e) => {
                          e.preventDefault();
                          onSubmit(e);
                        }}
                        variant="primary"
                        className="btn btn-theme"
                      >
                        Continue
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
