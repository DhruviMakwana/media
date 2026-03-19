import React, { useEffect, useState } from "react";
import orderSummaryStyle from "./orderSummary.module.scss";
import { Button, Col, Row } from "react-bootstrap";
import Image from "next/image";
import {
  checkOutPayment,
  getSubscriptionPlanById,
} from "@/services/accountService";
import { setLocalStorage } from "@/lib/utils/localStorage";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import Loader from "@/components/ui/loader/loader";

export default function OrderSummary({ id }: any) {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<any>(null);
  const handlePayment = async () => {
    try {
      setLoading(true);
      let payload = {
        plan_id: id,
      };
      const response = await checkOutPayment(payload);
      if (response) {
        setLocalStorage(STORAGE_KEYS.ORDER_DETAILS, JSON.stringify(plan));
        window.location.href = response.data;
      }
    } catch (error) {
      console.error("Payment error:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const response = await getSubscriptionPlanById(id);

        if (response) {
          setPlan(response);
        }
      } catch (error) {
        console.error("Failed to fetch subscription plans:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPlans();
    }
  }, [id]);
  const taxAmount = plan?.amount
    ? (parseFloat(plan.amount) * 0.05).toFixed(2)
    : "0.00";
  return (
    <>
      {loading && <Loader />}
      <Row className="g-0">
        <Col xs={12} sm={12} md={12} lg={12} xl={7} xxl={8}>
          <div className={orderSummaryStyle.orderSummaryMain}>
            <div className={orderSummaryStyle.planBox}>
              <div className={orderSummaryStyle.planBoxDetails}>
                <Row className="g-3 align-items-center">
                  <Col xs={12} sm={6} md={7} lg={7}>
                    <div className={orderSummaryStyle.planBoxDetailsLeft}>
                      <div className={orderSummaryStyle.planBoxImg}>
                        <Image
                          src="/images/landing-page/pricing-img2.svg"
                          alt="plan"
                          width={30}
                          height={30}
                          className={orderSummaryStyle.planBoxImgGrowth}
                        />
                      </div>
                      <div className={orderSummaryStyle.planBoxDetailsText}>
                        <h3>{plan?.name || "Plan Name"}</h3>
                        <p>{plan?.description || "Plan Description"}</p>
                      </div>
                    </div>
                  </Col>
                  <Col xs={12} sm={6} md={5} lg={5}>
                    <div className={orderSummaryStyle.planBoxDetailsRight}>
                      <p className={orderSummaryStyle.planDateAmt}>
                        $ {parseFloat(plan?.amount || "0").toFixed(2)}/
                        {plan?.duration_unit === "month"
                          ? "Month"
                          : plan?.duration_unit}
                      </p>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
            <div className={orderSummaryStyle.orderSummaryDetails}>
              <ul className={orderSummaryStyle.orderSummaryList}>
                {plan?.feature_details.map((feature: any) => (
                  <li key={feature.id}>
                    <p>{feature.display_label}</p>
                    <p>
                      {feature.limit > 0 &&
                      feature.duration_unit !== "no_limit" ? (
                        `${feature.limit} ${feature.duration_unit}`
                      ) : (
                        <Image
                          src="/images/account/checkbox.svg"
                          alt="check"
                          width={24}
                          height={24}
                          className={orderSummaryStyle.orderCheckImg}
                        />
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Col>
        <Col xs={12} sm={12} md={12} lg={12} xl={5} xxl={4}>
          <div className={orderSummaryStyle.PaymentSummaryMain}>
            <div className={orderSummaryStyle.PaymentSummaryHeder}>
              <h3>Payment Summary</h3>
            </div>
            <div className={orderSummaryStyle.PaymentSummaryListMain}>
              <ul className={orderSummaryStyle.PaymentSummaryList}>
                <li>
                  <p>Duration</p>
                  <p>
                    {plan?.duration_value}{" "}
                    {plan?.duration_unit === "day"
                      ? "Day"
                      : plan?.duration_unit === "month"
                      ? "Month"
                      : plan?.duration_unit}
                  </p>
                </li>
                <li>
                  <p>Subscription Starts On</p>
                  <p>{new Date().toLocaleDateString("en-GB")}</p>
                </li>
                <li>
                  <p>Subscription End On</p>
                  <p>
                    {plan?.duration_unit && plan?.duration_value
                      ? new Date(
                          new Date().getTime() +
                            (plan.duration_unit === "day"
                              ? plan.duration_value * 24 * 60 * 60 * 1000
                              : plan.duration_unit === "month"
                              ? plan.duration_value * 30 * 24 * 60 * 60 * 1000
                              : plan.duration_unit === "year"
                              ? plan.duration_value * 365 * 24 * 60 * 60 * 1000
                              : 0)
                        ).toLocaleDateString("en-GB")
                      : "-"}
                  </p>
                </li>
                <li>
                  <p>Plan Amount</p>
                  <p>$ {plan?.amount ?? "0.00"}</p>
                </li>
                <li>
                  <p>Discount</p>
                  <p>$ 0.00</p>
                </li>
                <li>
                  <p>Tax (5%)</p>
                  <p>
                    $ 0.00
                    {/* {plan?.amount
                      ? (parseFloat(plan.amount) * 0.05).toFixed(2)
                      : "0.00"} */}
                  </p>
                </li>
              </ul>
            </div>
            <div className={orderSummaryStyle.PaymentSummaryFooter}>
              <ul className={orderSummaryStyle.PaymentTotal}>
                <li>
                  <p>Total Amount</p>
                  <p>
                    $ {plan?.amount}
                    {/* {plan?.amount
                      ? (
                          parseFloat(plan.amount) +
                          parseFloat(
                            (parseFloat(plan.amount) * 0.05).toFixed(2)
                          )
                        ).toFixed(2)
                      : "0.00"} */}
                  </p>
                </li>
              </ul>
              <div className={`${orderSummaryStyle.btnGroup}`}>
                <Button
                  className={`${orderSummaryStyle.paymentBtn} btn btn-theme`}
                  onClick={handlePayment}
                >
                  Continue to Payment
                  <Image
                    src="/images/sidebar/arrow-right-btn.svg"
                    alt="arrow"
                    width={18}
                    height={18}
                  />
                </Button>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </>
  );
}
