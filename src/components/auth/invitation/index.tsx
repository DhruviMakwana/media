"use client";
import React, { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enqueueSnackbar } from "notistack";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import AuthShapes from "../auth-shapes";
import AuthShowcase from "../auth-showcase";
import AuthBrandHeader from "../auth-brand-header";
import Loader from "@/components/ui/loader/loader";
import { PasswordInput } from "@/components/ui/form/password-input";
import { IUserInvitationForm } from "@/types/auth.types";
import { userInvitationFormSchema } from "@/lib/validators/auth.validator";
import authStyles from "../../../styles/auth.module.scss";
import { ROUTES } from "@/constants/appRoutes";
import { TextInput } from "@/components/ui/form/text-input";
import { setInvitedUser, verifyUserInvitationToken } from "@/services/userManagementService";

interface IParams {
  token: string;
}

export default function UserInvitation({ params }: { params: IParams }) {
  const { token = "" } = params;

  const [isTokenValid, setIsTokenValid] = useState<boolean>(false);
  const [invitedUserData, setInvitedUserData] = useState<any>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IUserInvitationForm>({
    resolver: zodResolver(userInvitationFormSchema),
  });

  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = async (data: IUserInvitationForm) => {

    if(!invitedUserData) return;
    try {
      setLoading(true);
      const payload = {
        ...data,
        email: invitedUserData?.invited_email
      }
      const response = await setInvitedUser(payload);
      if (response) {
        enqueueSnackbar(
          "Your account is setup successfully. Please login to continue",
          { variant: "success" }
        );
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
    if (!token) return;
    try {
      const data = await verifyUserInvitationToken(token);
      setIsTokenValid(true);
      setInvitedUserData(data)
    } catch (error) {
      console.log(error);
      // enqueueSnackbar(error?.message, { variant: "error" });
      enqueueSnackbar('This invitation link is no longer valid', { variant: "error" });
      setTimeout(() => {
        // await router.push(ROUTES.AUTH.LOGIN);
        window.location.href = ROUTES.AUTH.LOGIN;
      }, 1000);
    }
  }, [token]);

  useEffect(() => {
    verifyToken();
  }, [verifyToken]);

  return (
    <>
      {(loading || !token || !isTokenValid) && <Loader />}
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
                    subheading="Please fill the below details to continue"
                    heading="Welcome to Engage Beast"
                  />
                  <Form
                    className={`${authStyles.authForm} ${authStyles.authFormFP} `}
                    onSubmit={handleSubmit(onSubmit)}
                  >
                    <div className={authStyles.authFormRow}>
                      <Row className="g-3">
                        <Col lg={12}>
                          <TextInput
                            label="First Name"
                            type="text"
                            placeholder="Enter First Name"
                            className="input-filled"
                            register={register("first_name")}
                            error={errors.first_name}
                          />
                        </Col>
                        <Col lg={12}>
                          <TextInput
                            label="Last Name"
                            type="text"
                            placeholder="Enter Last Name"
                            className="input-filled"
                            register={register("last_name")}
                            error={errors.last_name}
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
                        <Col lg={12}>
                          <PasswordInput
                            label="Confirm Password"
                            placeholder="Re-Enter Password here"
                            className="input-filled"
                            register={register("confirm_password")}
                            error={errors?.confirm_password}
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
                        Continue To Platform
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
