"use client";
import React, { useEffect, useState } from "react";
import { Collapse } from "react-bootstrap";
import styles from "./AddOnCollapseStyle.module.scss";
import Image from "next/image";
import Link from "next/link";
import AddOnCard from "../add-on-card/addonCard";
import { getSubscriptionPlans } from "@/services/accountService";
import { ROUTES } from "@/constants/appRoutes";

export default function AddOnCollapse({ user }: any) {
  const [open, setOpen] = useState(true);
  const [loading, setLoading] = useState(false);

  const [plans, setPlans] = useState([]);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const query: any = {};
        query.add_on_monthly = true;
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
  }, []);

  return (
    <div className={`${styles.addOnWrapper} addOnCollapse`}>
      <div className={styles.addOnHeader}>
        <div className={styles.AddOnTitle}>
          <div className={`${styles.addOnWrapperLeft}`}>
            <Image
              width={27}
              height={28}
              src="/images/account/add-on.svg"
              alt="Add-On Icon"
            />
          </div>
          <div className={styles.AddOnTitleGroup}>
            <h3>Add-Ons</h3>
            <p>Connect More Social Accounts</p>
          </div>
        </div>

        <div className={styles.addBadgeMain}>
          <div className={styles.addBadgeChild}>
            <div className={styles.addBadgeGray}>
              <p>
                Active Add-Ons{" "}
                <span>{user?.add_on_subscription_details?.length}</span>
              </p>
            </div>
            <div className={styles.btnGroup}>
              <Link
                className="btn btn-theme btn-sm btn-primary"
                href={`${ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION_ORDER_SUMMARY}/${plans[0]?.id}`}
              >
                Get Add-On
                <Image
                  src="/images/account/add-circle.svg"
                  alt="right arrow"
                  width={20}
                  height={20}
                />
              </Link>
            </div>
            <div
              className={`${styles.iconRight} iconRight`}
              onClick={() => setOpen(!open)}
            >
              <Image
                src="/images/account/arrow-right.svg"
                alt="arrow-right-icon"
                width={24}
                height={24}
              />
            </div>
          </div>
        </div>
      </div>
      <Collapse
        in={open}
        className={`${styles.addOnCollapseContent} addOnCollapseContent`}
      >
        <div className={styles.addCardContentMain}>
          <div className={styles.addOnCardMain}>
            {Array.isArray(user?.add_on_subscription_details) &&
              user.add_on_subscription_details.length === 0 && (
                <div className={styles.addCardContent}>
                  <div className={styles.addSocialIcon}>
                    <Image
                      src="/images/account/add-on-img-2.svg"
                      alt="add-on-icon"
                      width={308}
                      height={50}
                    />
                  </div>
                  <h5>Want to Connect more Social Accounts?</h5>
                  <p>Pay $29 to add up to 5 more social accounts.</p>
                  <div className={styles.addBtnGroup}>
                    <Link
                      href={`${ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION_ORDER_SUMMARY}/${plans[0]?.id}`}
                      className="btn btn-theme btn-sm btn-primary"
                    >
                      Get Add-Ons
                      <Image
                        src="/images/sidebar/arrow-right-btn.svg"
                        alt="right arrow"
                        width={20}
                        height={20}
                      />
                    </Link>
                  </div>
                </div>
              )}
            {Array.isArray(user?.add_on_subscription_details) &&
              user.add_on_subscription_details.length > 0 && (
                <AddOnCard data={user.add_on_subscription_details} />
              )}
          </div>
        </div>
      </Collapse>
    </div>
  );
}
