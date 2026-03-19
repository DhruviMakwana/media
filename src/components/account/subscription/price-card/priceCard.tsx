import React, { useEffect, useMemo, useState } from "react";
import priceCardStyle from "./priceCard.module.scss";
import Image from "next/image";
import { Col, Row } from "react-bootstrap";
import {
  downgradeSubscription,
  getSubscriptionPlans,
  upgradeSubscription,
} from "@/services/accountService";
import Loader from "@/components/ui/loader/loader";
import ChangePlanModal from "@/components/modal/changePlanModal";
import { useAppSelector } from "@/store/hooks";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/appRoutes";
import { setLocalStorage } from "@/lib/utils/localStorage";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import { enqueueSnackbar } from "notistack";

export default function PriceCard({ type }: any) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const subData = useAppSelector((state) => state?.subscriptionPlan);
  const [subscriptionDetails, setSubscriptionDetails] = useState(null);
  const nextBillingDate = useMemo(() => {
    if (subData) {
      return subData?.next_billing_date;
    }
    return "";
  }, [subData]);
  const router = useRouter();
  const handleCloseModal = () => {
    setShowCancelModal(false);
  };

  const currentAmount = parseFloat(subscriptionDetails?.amount ?? 0);
  const newAmount = parseFloat(selectedPlan?.amount ?? 0);
  const currentInterval = subscriptionDetails?.duration_unit ?? "month";
  const newInterval = selectedPlan?.duration_unit ?? "month";

  const isUpgrade =
    (currentInterval === "month" && newInterval === "year") ||
    (currentInterval === newInterval && newAmount > currentAmount);

  const isDowngrade =
    !isUpgrade &&
    ((currentInterval === "year" && newInterval === "month") ||
      (currentInterval === newInterval && newAmount < currentAmount));

  const handleConfirmCancel = async () => {
    try {
      setLoading(true);
      if (selectedPlan?.id) {
        if (isUpgrade) {
          const payload = {
            upgrade_plan_id: selectedPlan.id,
          };

          const response = await upgradeSubscription(payload);
          enqueueSnackbar("Plan upgraded successfully!", {
            variant: "success",
          });
          setShowCancelModal(false);
        } else if (isDowngrade) {
          const payload = {
            downgrade_plan_id: selectedPlan.id,
          };
          const response = await downgradeSubscription(payload);
          setLocalStorage(
            STORAGE_KEYS.ORDER_DETAILS,
            JSON.stringify(selectedPlan)
          );
          window.location.href = response.data;
        }
      }
    } catch (error: any) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (subData) {
      setSubscriptionDetails(subData?.plan_details);
    }
  }, [subData]);
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const query: any = {};
        if (type === "monthly") query.monthly = true;
        if (type === "yearly") query.yearly = true;
        const response = await getSubscriptionPlans(query);
        if (response?.results) {
          setPlans(response.results);
          console.log("response", response);
        }
      } catch (error) {
        console.error("Failed to fetch subscription plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, [type]);

  const imageMap: Record<string, string> = {
    "starter-plan-month-1": "/images/landing-page/pricing-img1.svg",
    "growth-month-1": "/images/landing-page/pricing-img2.svg",
    "agencyenterprise-month-1": "/images/landing-page/pricing-img3.svg",
  };
  return (
    <>
      {loading && <Loader />}
      <Row className="g-3">
        {plans.map((plan, idx) => {
          const isCurrentPlan =
            subscriptionDetails?.name === plan.name &&
            subscriptionDetails?.duration_unit === plan.duration_unit;

          return (
            <Col xl={4} lg={6} md={6} sm={12} xs={12} key={plan.id}>
              <div
                className={`${priceCardStyle["card"]} ${
                  isCurrentPlan ? priceCardStyle["disabled-card"] : ""
                }`}
              >
                <div className={priceCardStyle["card-top"]}>
                  <div className={priceCardStyle["card-left"]}>
                    <Image
                      src={
                        imageMap[plan?.slug] ||
                        "/images/landing-page/pricing-img1.svg"
                      }
                      width={48}
                      height={48}
                      alt="pricing img"
                    />
                  </div>
                </div>

                <div className={priceCardStyle["card-middle"]}>
                  <h4>{plan.name}</h4>
                  <p>{plan.description}</p>
                  <h2>
                    $ {parseFloat(plan.amount).toFixed(2)}/
                    {plan.duration_unit === "month" ? "Month" : "Year"}
                  </h2>
                </div>

                <div className={priceCardStyle["card-btm"]}>
                  <div className={priceCardStyle["feature-btm"]}>
                    <h3>Features Included</h3>
                    <span>Add-on Available</span>
                  </div>
                  <ul className={priceCardStyle["pricing-list"]}>
                    {plan.feature_details.map((feature) => (
                      <li key={feature.id}>{feature.display_label}</li>
                    ))}
                  </ul>
                </div>

                <div className={priceCardStyle["select-plan-btn"]}>
                  <button
                    type="button"
                    className={`${priceCardStyle["btn-plan"]} btn-outline btn ${
                      isCurrentPlan ? priceCardStyle["disabled-btn"] : ""
                    }`}
                    disabled={isCurrentPlan}
                    onClick={() => {
                      if (!isCurrentPlan) {
                        setSelectedPlan(plan);
                        if (!isUpgrade && !isDowngrade) {
                          router.push(
                            `${ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION_ORDER_SUMMARY}/${plan.id}`
                          );
                        } else {
                          setShowCancelModal(true);
                        }
                      }
                    }}
                  >
                    {isCurrentPlan ? "Your Current Plan" : "Select Plan"}
                    {!isCurrentPlan && (
                      <>
                        <Image
                          src="/images/landing-page/arrow-right.svg"
                          width={20}
                          height={20}
                          alt="arrow"
                          className={priceCardStyle["black-arrow"]}
                        />
                        <Image
                          src="/images/landing-page/arrow-white.svg"
                          width={20}
                          height={20}
                          alt="arrow"
                          className={priceCardStyle["white-arrow"]}
                        />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Col>
          );
        })}
      </Row>

      <ChangePlanModal
        data={subscriptionDetails}
        newPlan={selectedPlan}
        nextBillingDate={nextBillingDate}
        show={showCancelModal}
        onClose={handleCloseModal}
        onConfirm={handleConfirmCancel}
      />
    </>
  );
}
