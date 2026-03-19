"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import dashboardStyle from "../../../styles/account.module.scss";
import subscriptionStyle from "../../../styles/dbSubscription.module.scss";
import {
  Badge,
  Col,
  Container,
  OverlayTrigger,
  Row,
  Tooltip,
} from "react-bootstrap";
import UserCard from "./user-card/userCard";
import PaginationItem from "../pagination/pagination";
import InvoiceTable from "./invoice-table/invoiceTable";
import DashboardHeder from "./dashboard-header/dashboardHeder";
import moment from "moment";
import { getInvoices } from "@/services/accountService";
import Loader from "@/components/ui/loader/loader";
import AddOnCollapse from "./add-on-collapse/AddOnCollapse";
import { useUserAccount } from "@/hooks/api/useUserAccount";

export default function SubscriptionsPlans() {
  const { user, loading, subscription } = useUserAccount();
  const [subscriptionDetails, setSubscriptionDetails] = useState<any>(null);

  const nextBillingDate = subscriptionDetails?.next_billing_date;

  const daysLeft = moment(nextBillingDate).diff(moment(), "days");
  const [offset, setOffset] = useState(0);
  const [limit] = useState(10);
  const [invoices, setInvoices] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [usage, setUsage] = useState({
    used_user: 0,
    total_user: 0,
    used_total_account: 0,
    total_account: 0,
    used_ai_replies: 0,
    ai_replies: 0,
  });
  useEffect(() => {
    setSubscriptionDetails(subscription);
    setUsage(subscription?.usage_data);
  }, [subscription]);

  const fetchInvoices = async () => {
    try {
      const response = await getInvoices({ limit, offset });
      if (response?.results) {
        setInvoices(response.results);
        setTotalCount(response.count);
      }
    } catch (err) {
      console.error("Failed to fetch invoices:", err);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, [offset]);

  const imageMap: Record<string, string> = {
    "starter-plan-month-1": "/images/landing-page/pricing-img1.svg",
    "growth-month-1": "/images/landing-page/pricing-img2.svg",
    "agencyenterprise-month-1": "/images/landing-page/pricing-img3.svg",
  };
  return (
    <>
      {loading.subscription && <Loader />}
      <section className={`${dashboardStyle.dashboardSection}`}>
        <DashboardHeder />

        <div
          className={`${dashboardStyle.dashboardContent} ${dashboardStyle.dashboardContent2}  p-0`}
        >
          <Container fluid className="px-0">
            <div className={subscriptionStyle.subscriptionMain}>
              <div className={subscriptionStyle.planBox}>
                {/* Free Plan */}
                <div className={subscriptionStyle.planBoxDetails}>
                  <Row className="g-3 align-items-center">
                    <Col xs={12} sm={6} md={7} lg={7}>
                      <div className={subscriptionStyle.planBoxDetailsLeft}>
                        <div className={subscriptionStyle.planBoxImg}>
                          <Image
                            src={
                              imageMap[user?.subscription_details?.slug] ||
                              "/images/landing-page/pricing-img4.svg"
                            }
                            alt="plan"
                            width={30}
                            height={30}
                            className={subscriptionStyle.planBoxImgFree}
                          />
                        </div>
                        <div className={subscriptionStyle.planBoxDetailsText}>
                          <h3>
                            {subscriptionDetails?.plan_details?.name ||
                              "Free Plan"}{" "}
                            {user?.subscription_details?.id != 0 && (
                              <Badge
                                className={
                                  user?.subscription_details?.status ===
                                  "Active"
                                    ? "activeBadge"
                                    : "inactiveBadge"
                                }
                              >
                                {subscriptionDetails?.status || "Unknown"}
                              </Badge>
                            )}
                          </h3>
                          <p>
                            {subscriptionDetails?.plan_details?.description ||
                              "Free Plan"}
                          </p>
                        </div>
                      </div>
                    </Col>
                    <Col xs={12} sm={6} md={5} lg={5}>
                      {user?.subscription_details?.id != 0 && (
                        <div className={subscriptionStyle.planBoxDetailsRight}>
                          <div className={subscriptionStyle.planBoxDetailsSum}>
                            <ul>
                              <li>
                                <p>
                                  Days Left
                                  <OverlayTrigger
                                    placement="top"
                                    delay={{ show: 250, hide: 400 }}
                                    overlay={
                                      <Tooltip id="tooltip1">
                                        You will not be able to access all the
                                        features after {daysLeft} Days.
                                      </Tooltip>
                                    }
                                  >
                                    <Image
                                      src="/images/account/info-circle.svg"
                                      alt="info"
                                      width={12}
                                      height={12}
                                    />
                                  </OverlayTrigger>
                                </p>
                                <p>{daysLeft} days</p>
                              </li>
                              <li>
                                <p>Purchased On</p>
                                <p>
                                  {subscriptionDetails?.plan_details?.created
                                    ? moment(
                                        subscriptionDetails.plan_details.created
                                      ).format("DD MMM YYYY")
                                    : "--"}
                                </p>
                              </li>
                              {/* {subscriptionDetails?.cancelled_data && (
                                <li>
                                  <p>Cancelled On</p>
                                  <p>
                                    {moment(
                                      subscriptionDetails.cancelled_data
                                    ).format("DD MMM YYYY")}
                                  </p>
                                </li>
                              )} */}
                              <li>
                                <p>Expires On</p>
                                <p>
                                  {subscriptionDetails?.next_billing_date
                                    ? moment(
                                        subscriptionDetails.next_billing_date
                                      ).format("DD MMM YYYY")
                                    : "--"}
                                </p>
                              </li>
                            </ul>
                          </div>
                        </div>
                      )}
                    </Col>
                  </Row>
                </div>

                <div className={subscriptionStyle.planBoxCardMain}>
                  <Row className={`${subscriptionStyle.planBoxCardRow} g-3`}>
                    <Col xs={12} sm={4} md={4} lg={4}>
                      <UserCard
                        title={"Users"}
                        userNum={`${usage?.used_user || 0}/${
                          usage?.total_user || 0
                        }`}
                      />
                    </Col>
                    <Col xs={12} sm={4} md={4} lg={4}>
                      <UserCard
                        title={"Accounts Connected"}
                        userNum={`${usage?.used_total_account || 0}/${
                          usage?.total_account || 0
                        }`}
                      />
                    </Col>
                    <Col xs={12} sm={4} md={4} lg={4}>
                      <UserCard
                        title={"AI Replies"}
                        userNum={`${usage?.used_ai_replies || 0}/${
                          usage?.ai_replies || 0
                        }`}
                      />
                    </Col>
                  </Row>
                </div>
                {user?.subscription_details?.id != 0 && (
                  <div className={subscriptionStyle.getAddOnMain}>
                    <AddOnCollapse user={user} />
                  </div>
                )}
              </div>
              {user?.subscription_details?.id != 0 && (
                <>
                  <div className={subscriptionStyle.invoiceTitle}>
                    <h2>Your Invoices</h2>
                  </div>
                  <div className={subscriptionStyle.invoiceTableMain}>
                    <InvoiceTable invoices={invoices} />
                  </div>
                </>
              )}
            </div>
          </Container>
          {user?.subscription_details?.id != 0 && (
            <PaginationItem
              limit={limit}
              offset={offset}
              total={totalCount}
              setOffset={setOffset}
            />
          )}
        </div>
      </section>
    </>
  );
}
