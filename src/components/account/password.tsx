"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import dashboardStyle from "../../styles/account.module.scss";
import passwordStyle from "../../styles/dbPassword.module.scss";
import Link from "next/link";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enqueueSnackbar } from "notistack";
import { IAccountPasswordForm, IUserProfile } from "@/types/account.types";
import { accountPasswordValidationSchema } from "@/lib/validators/account.validator";
import { PasswordInput } from "../ui/form/password-input";
import Loader from "@/components/ui/loader/loader";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  getUserProfile,
  resetUserPassword,
  setUserPassword,
} from "@/services/accountService";
import { updateUser } from "@/store/slices/accountSlice";

const defaultValues = {
  current_password: "",
  new_password: "",
  confirm_password: "",
};

export default function Password() {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<IAccountPasswordForm>({
    defaultValues,
    resolver: zodResolver(accountPasswordValidationSchema),
  });
  const dispatch = useAppDispatch();
  const user: IUserProfile = useAppSelector((state) => state.account);

  const [loading, setLoading] = useState<boolean>(false);

  const onSubmit = async (data: IAccountPasswordForm) => {
    try {
      setLoading(true);
      let response = false;
      if (isSetPassword) {
        const payload = {
          new_password: data?.new_password,
          confirm_password: data?.confirm_password,
        };
        response = await setUserPassword(payload);
      } else {
        response = await resetUserPassword(data);
      }

      if (response) {
        enqueueSnackbar("Password updated successfully", {
          variant: "success",
        });
        reset(defaultValues);
        const data = await getUserProfile();
        await dispatch(updateUser(data));
      }
    } catch (error: any) {
      console.log(error);
      enqueueSnackbar(error.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      setLoading(false);
    }
  }, [user]);

  const isSetPassword = useMemo(() => {
    if (!user) return false;
    return user?.set_password || false;
  }, [user]);
  const handleCancel = () => {
    reset(defaultValues);
  };
  return (
    <>
      {loading && <Loader />}
      <section className={dashboardStyle.dashboardSection}>
        <div className={dashboardStyle.dashboardHeader}>
          <Container fluid>
            <div className={dashboardStyle.dashboardHeaderGroup}>
              <h2>Change Password</h2>
            </div>
          </Container>
        </div>
        <div className={dashboardStyle.dashboardContent}>
          <Container fluid className={dashboardStyle.dbContainer}>
            <div className={passwordStyle.myProfile}>
              <Form
                className={passwordStyle.myProfileForm}
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className={passwordStyle.myProfileMain}>
                  <div className={passwordStyle.formErrorDiv}>
                    <Image
                      src="/images/sidebar/icons/info-circle.svg"
                      alt="warning"
                      width={24}
                      height={24}
                    />
                    <p>
                      Please ensure your password includes at least one special character, one uppercase letter, one lowercase letter, and one digit.
                    </p>
                  </div>
                  <Row className="g-xl-5 g-lg-5 g-md-4 g-sm-3 g-3">
                    {!isSetPassword && (
                      <>
                        <Col lg={6} md={6} sm={12}>
                          <PasswordInput
                            label="Current Password"
                            type="password"
                            placeholder="Enter your password here"
                            className="input-filled form-control-sm"
                            register={register("current_password")}
                            error={errors.current_password}
                          />
                        </Col>
                        <Col lg={6} md={6} sm={12}></Col>
                      </>
                    )}
                    <Col lg={6} md={6} sm={12}>
                      <PasswordInput
                        label="New Password"
                        type="password"
                        placeholder="Enter your new password here"
                        className="input-filled form-control-sm"
                        register={register("new_password")}
                        error={errors.new_password}
                      />
                    </Col>
                    <Col lg={6} md={6} sm={12}>
                      <PasswordInput
                        label="Repeat New Password"
                        type="password"
                        placeholder="Repeat New Password here"
                        className="input-filled form-control-sm"
                        register={register("confirm_password")}
                        error={errors.confirm_password}
                      />
                    </Col>
                  </Row>
                </div>
                <div className={passwordStyle.dashboardFooter}>
                  <div className={passwordStyle.btnGroup}>
                    <Button
                      variant="primary"
                      className="btn btn-cancel"
                      onClick={handleCancel}
                      disabled={!isDirty}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      size="lg"
                      className="btn btn-theme"
                      type="submit"
                    >
                      Save Changes
                      <Image
                        src="/images/sidebar/arrow-right-btn.svg"
                        alt="right arrow"
                        width={20}
                        height={20}
                      />
                    </Button>
                  </div>
                </div>
              </Form>
            </div>
          </Container>
        </div>
      </section>
    </>
  );
}
