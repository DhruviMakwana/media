"use client";
import React, { useEffect, useState } from "react";
import Style from "./style.module.scss";
import { ST } from "next/dist/shared/lib/utils";
import { Col, Row } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/appRoutes";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { getSubscriptionPlans } from "@/services/accountService";

const Pricing = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState("monthly");
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const query = {};
        if (type === "monthly") query.monthly = true;
        if (type === "yearly") query.yearly = true;
        const response = await getSubscriptionPlans(query);
        if (response?.results) {
          setPlans(response.results);
        }
      } catch (error) {
        console.error("Failed to fetch subscription plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, [type]);

  const imageMap = {
    "Starter Plan": "/images/landing-page/pricing-img1.svg",
    Growth: "/images/landing-page/pricing-img2.svg",
    "Agency/Enterprise": "/images/landing-page/pricing-img3.svg",
  };
  return (
    <>
      <div className={`${Style["pricing-section"]} ptb-100`} id="pricing">
        <div className="cust-container">
          <div className={Style["section-top"]}>
            <div className="section-title">
              <h2>
                Transparent Pricing for <span>Managing Social Media</span>
              </h2>
              <p>
                Engage Beast has transformed the way I manage my social media!
                The user-friendly interface makes scheduling posts a breeze
              </p>
            </div>
          </div>
          {/* pricing details start */}
          <div>
            <Tabs
              activeKey={type}
              id="uncontrolled-tab-example"
              onSelect={(k) => k && setType(k)}
              className={`${Style["price-tab-details"]} landing-tab-list`}
            >
              <Tab eventKey="monthly" title="Monthly">
                <div className={Style["pricing-detail"]}>
                  <Row className={Style["row"]}>
                    {plans.map((plan, index) => (
                      <Col md={4} lg={4} xs={12} key={plan.id}>
                        <div className={Style["card"]}>
                          <div className={Style["card-top"]}>
                            <div className={Style["card-left"]}>
                              <Image
                                src={
                                  imageMap[plan?.name] ||
                                  "/images/landing-page/pricing-img1.svg"
                                }
                                width={48}
                                height={48}
                                alt="pricing img"
                              />
                            </div>
                            {plan.name === "Growth" && (
                              <div className={Style["card-right"]}>
                                <span>
                                  <Image
                                    src="/images/landing-page/star.svg"
                                    width={22}
                                    height={22}
                                    alt="star"
                                  />
                                  Recommended
                                </span>
                              </div>
                            )}
                          </div>

                          <div className={Style["card-middle"]}>
                            <h4>{plan.name}</h4>
                            <p>{plan.description}</p>
                            <h2>
                              $ {plan.amount}/
                              {plan.duration_unit === "month"
                                ? "Month"
                                : plan.duration_unit}
                            </h2>
                          </div>

                          <div className={Style["card-btm"]}>
                            <div className={Style["feature-btm"]}>
                              <h3>Features Included</h3>
                              <span>Add-on Available</span>
                            </div>
                            <ul className={Style["pricing-list"]}>
                              {plan.feature_details.map((feature) => (
                                <li key={feature.id}>
                                  {feature.display_label}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className={Style["select-plan-btn"]}>
                            <Link
                              href={`${ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION_ORDER_SUMMARY}/${plan?.id}`}
                              className={`${Style["btn-plan"]} btn-outline btn`}
                            >
                              Select Plan
                              <Image
                                src="/images/landing-page/arrow-right.svg"
                                width={20}
                                height={20}
                                alt="arrow"
                                className={Style["black-arrow"]}
                              />
                              <Image
                                src="/images/landing-page/arrow-white.svg"
                                width={20}
                                height={20}
                                alt="arrow"
                                className={Style["white-arrow"]}
                              />
                            </Link>
                          </div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </div>
              </Tab>
              <Tab eventKey="yearly" title="Yearly">
                <div className={Style["pricing-detail"]}>
                  <Row className={Style["row"]}>
                    {plans.map((plan, index) => (
                      <Col md={4} lg={4} xs={12} key={plan.id}>
                        <div className={Style["card"]}>
                          <div className={Style["card-top"]}>
                            <div className={Style["card-left"]}>
                              <Image
                                src={
                                  imageMap[plan?.name] ||
                                  "/images/landing-page/pricing-img1.svg"
                                }
                                width={48}
                                height={48}
                                alt="pricing img"
                              />
                            </div>
                            {plan.name === "Growth" && (
                              <div className={Style["card-right"]}>
                                <span>
                                  <Image
                                    src="/images/landing-page/star.svg"
                                    width={22}
                                    height={22}
                                    alt="star"
                                  />
                                  Recommended
                                </span>
                              </div>
                            )}
                          </div>

                          <div className={Style["card-middle"]}>
                            <h4>{plan.name}</h4>
                            <p>{plan.description}</p>
                            <h2>
                              $ {plan.amount}/
                              {plan.duration_unit === "month"
                                ? "Month"
                                : plan.duration_unit}
                            </h2>
                          </div>

                          <div className={Style["card-btm"]}>
                            <div className={Style["feature-btm"]}>
                              <h3>Features Included</h3>
                              <span>Add-on Available</span>
                            </div>
                            <ul className={Style["pricing-list"]}>
                              {plan.feature_details.map((feature) => (
                                <li key={feature.id}>
                                  {feature.display_label}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className={Style["select-plan-btn"]}>
                            <Link
                              href={`${ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION_ORDER_SUMMARY}/${plan?.id}`}
                              className={`${Style["btn-plan"]} btn-outline btn`}
                            >
                              Select Plan
                              <Image
                                src="/images/landing-page/arrow-right.svg"
                                width={20}
                                height={20}
                                alt="arrow"
                                className={Style["black-arrow"]}
                              />
                              <Image
                                src="/images/landing-page/arrow-white.svg"
                                width={20}
                                height={20}
                                alt="arrow"
                                className={Style["white-arrow"]}
                              />
                            </Link>
                          </div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </div>
              </Tab>
            </Tabs>
          </div>

          {/* pricing details end */}

          <div className={Style["cta-section"]}>
            <div className={Style["left"]}>
              <div className={Style["card-img"]}>
                <Image
                  src="/images/landing-page/cta-icon.svg"
                  width={59}
                  height={49}
                  alt="cta-icon"
                />
              </div>
              <div className={Style["left-text"]}>
                <h4>Confused which plan to choose?</h4>
                <h2>Try Engage Beast Free</h2>
                <ul>
                  <li>
                    1 Social Profile<span>|</span>
                  </li>
                  <li>
                    1 User<span>|</span>
                  </li>
                  <li>
                    Basic AI Replies (10/Month)<span>|</span>
                  </li>
                  <li>
                    07 Days Message History<span>|</span>
                  </li>
                  <li>
                    Desktop + Mobile Access<span>|</span>
                  </li>
                  <li>No Credit Card Required</li>
                </ul>
              </div>
            </div>
            <div className={Style["right"]}>
              <Link
                href={ROUTES.AUTH.LOGIN}
                className={`${Style["btn-outline"]} btn-cancel  btn`}
              >
                Get Started Free
                <Image
                  src="/images/landing-page/arrow-right.svg"
                  width={20}
                  height={20}
                  alt="arrow"
                  className={Style["black-arrow"]}
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pricing;
