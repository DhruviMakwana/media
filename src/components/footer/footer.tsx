"use client";
import React, { useMemo } from "react";
import {
  Container,
  Row,
  Col,
  Form,
} from "react-bootstrap";
import footerStyle from "./footer.module.scss";
import Image from "next/image";
import Link from "next/link";
import { TextInput } from "../ui/form/text-input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { emailSubscriptionValidationSchema } from "@/lib/validators/contact.validator";
import { enqueueSnackbar } from "notistack";
import { contactUs } from "@/services/contactService";
import { IEmailSubscriptionForm } from "@/types/contact.types";

const Footer = () => {

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(emailSubscriptionValidationSchema),
  });

  const onSubmit = async (data: IEmailSubscriptionForm) => {
    try {
      const payload = {
        ...data,
        contact_type: "email_subscription"
      }
      if(!payload.email_address){
        enqueueSnackbar("Email address is required", {
          variant: "error",
        });
        return;
      }
      const response = await contactUs(payload);
      if (response) {
        enqueueSnackbar("Your have successfully subscribed", {
          variant: "success",
        });
        reset({
          email_address: "",
        })
      }
    } catch (error: any) {
      enqueueSnackbar(error.message, { variant: "error" });
    } finally {
    }
  };

  const currentYear = useMemo(()=>{
    return new Date().getFullYear();
  },[]);

  return (
    <footer className={`${footerStyle.footer} pb-100`}>
      <Container className={`${footerStyle.headerContainer} cust-container`}>
        <div className={`${footerStyle.footerBox}`}>
          <Row>
            <Col xs={12} md={6} lg={6}>
              <div className={footerStyle.footerLogo}>
                <Image
                  src="/images/landing-page/logo.svg"
                  alt="Engage Beast Logo"
                  width={256}
                  height={89}
                  className={footerStyle.footerLogo}
                />
              </div>
              <ul className={footerStyle.footerMenu}>
                <li>
                  <Link href="#feature" id="">Features</Link>
                </li>
                <li>
                  <Link href="#faq">How It Works</Link>
                </li>
                <li>
                  <Link href="#pricing">Pricing</Link>
                </li>
                <li>
                  <Link href="#">About Us</Link>
                </li>
              </ul>
            </Col>
            <Col xs={12} md={6} lg={6}>
              <div className={`${footerStyle.subscribeBox}`}>
                <h4>Subscribe to Get Regular Updates</h4>
                <p>Quality Emails, No Spam We Promise</p>
                <Form id="emailSubscriptionForm" style={{ position: "relative" }} onSubmit={handleSubmit(onSubmit)}>
                  <TextInput
                    placeholder="ethanhunt@mi6.co.in.ue"
                    className={`${footerStyle.subscribeInput} input-filled`}
                    type="email"
                    register={register("email_address")}
                  />
                  <span className={footerStyle['message-icon']} onClick={() => 
                    {
                        const form = document.getElementById("emailSubscriptionForm") as HTMLFormElement;
                        form?.requestSubmit();
                      }}
                  >
                      <Image
                      src="/images/landing-page/send-2.svg"
                      alt="send-2"
                      width={24}
                      height={24}                      
                />
                  </span>
                </Form>
              </div>
            </Col>
          </Row>
          <div className={`${footerStyle.footerBottom}`}>
            <Row className="g-3">
              <Col
                xs={12}
                md={6}
                lg={6}
                className={`${footerStyle.footerBottomCol1}`}
              >
                <p className={`${footerStyle.copyrightText}`}>
                  &copy; {currentYear} Engage Beast.
                </p>
              </Col>
              <Col
                xs={12}
                md={6}
                lg={6}
                className={`${footerStyle.footerBottomCol2}`}
              >
                <ul className={`${footerStyle.footerBottomMenu}`}>
                  <li>
                    <Link href="#">Privacy Policy</Link>
                  </li>
                  <li>
                    <Link href="#">Terms of Service</Link>
                  </li>
                </ul>
              </Col>
            </Row>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
