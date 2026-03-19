"use client";
import React, { useState } from "react";
import Style from "./style.module.scss";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import { TextInput } from "@/components/ui/form/text-input";
import Image from "next/image";
import { contactUsValidationSchema } from "@/lib/validators/contact.validator";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enqueueSnackbar } from "notistack";
import { contactUs } from "@/services/contactService";
import Loader from "@/components/ui/loader/loader";

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(contactUsValidationSchema),
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const payload = {
        ...data,
        contact_type: "contact"
      }
      const response = await contactUs(payload);
      if (response) {
        enqueueSnackbar("Your message has been sent successfully.", {
          variant: "success",
        });
        reset({
          name: "",
          email_address: "",
          message: "",
        })
      }
    } catch (error) {
      enqueueSnackbar(error.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <Loader />}
      <section id="contact" className={`${Style["contact-section"]} landing-contact `}>
        <Container className={`${Style.containerContact} cust-container `}>
          <div className={`${Style.contactBox}`}>
            <Row
              className={`${Style.ContactBoxRow} `}
              
            >
              <Col lg={5} md={6} xs={12}>
                <Row className={`${Style.titleRow2} `}>
                  <Col lg={12} md={12} xs={10}>
                    <div className={Style["headingMedium"]}>
                      <h2 className="title">Still Got Queries? Contact Us</h2>
                    </div>
                  </Col>
                </Row>
                <div className={`${Style.contactForm}`}>
                  <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row className="g-3">
                      <Col xs={12} sm={12} md={12} lg={12} xl={12}>
                        <TextInput
                          label="Name"
                          type="text"
                          placeholder="Enter your name"
                          className="input-filled v2"
                          register={register("name")}
                          error={errors.name}
                        />
                      </Col>
                      <Col xs={12} sm={12} md={12} lg={12} xl={12}>
                        <TextInput
                          label="Email Address"
                          type="text"
                          placeholder="Enter your email Address"
                          className="input-filled v2"
                          register={register("email_address")}
                          error={errors.email_address}
                        />
                      </Col>
                      <Col xs={12} sm={12} md={12} lg={12} xl={12}>
                        <div className="form-group">
                          <Form.Label className="form-label">
                            Message
                          </Form.Label>
                          <Form.Control
                            as="textarea"
                            placeholder="Enter message here"
                            className="input-filled v2"
                            rows={5}
                            {...register("message")}
                          />
                          {errors?.message && (
                            <Form.Text className="text-danger">
                              {errors.message.message}
                            </Form.Text>
                          )}
                        </div>
                      </Col>
                      <Col
                        xs={12}
                        sm={12}
                        md={12}
                        lg={12}
                        xl={12}
                        className={`${Style.bntGroup} justify-content-end d-flex pt-1`}
                      >
                        <Button
                          variant="primary"
                          className="btn btn-theme continue-btn"
                          size="sm"
                          type="submit"
                        >
                          Continue
                        </Button>
                      </Col>
                    </Row>
                  </Form>
                </div>
              </Col>
              <Col lg={7} md={6} xs={12}>
                <div className={`${Style.contactImgMain} `}>
                  <div className={`${Style.contactImg} ${Style.contactImg1} `}>
                    <Image
                      src="/images/landing-page/contact-img.png"
                      alt="contact"
                      width={1020}
                      height={726}
                    />
                  </div>
                  <div className={`${Style.contactImg} ${Style.contactImg2} `}>
                    <Image
                      src="/images/landing-page/contact-img.png"
                      alt="contact"
                      width={1000}
                      height={726}
                    />
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>
    </>
  );
}
