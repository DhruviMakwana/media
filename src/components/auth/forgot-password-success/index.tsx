"use client";
import React from "react";
import authStyles from "../../../styles/auth.module.scss";
import { Col, Container, Row } from "react-bootstrap";
import AuthShapes from "../auth-shapes";
import AuthShowcase from "../auth-showcase";
import AuthBrandHeader from "../auth-brand-header";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/appRoutes";

export default function ForgotPasswordSuccess() {
  return (
    <>
      <div className={authStyles.authSection}>
        <AuthShapes />

        <Container className={authStyles.authSectionContainer}>
          <Row className={authStyles.authSectionRow}>
            <Col xl={6} lg={6} md={12} className={authStyles.authColLeft}>
              <AuthShowcase />
            </Col>
            <Col xl={6} lg={6} md={12}>
              <div className={authStyles.authRight}>
                <div
                  className={`${authStyles.authBox} ${authStyles.forgotPasswordOtAuth}`}
                >
                  <div className={authStyles.backToLogin} style={{ marginRight: "auto" }}>
                    <Link href={ROUTES.AUTH.LOGIN} className={authStyles.backBtn}>
                      <Image
                        src="/images/back-icon.svg"
                        alt="back icon"
                        width={12}
                        height={12}
                      />
                      Back to Login
                    </Link>
                  </div>
                  <div className="h-100 d-flex align-items-center flex-column justify-content-center">
                    <AuthBrandHeader
                      subheading="We’ve sent you an email with the password reset instruction. Check your spam folder if you can’t find it in your inbox"
                      heading="Check your Email "
                    />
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
