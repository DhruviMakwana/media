import React, { useEffect, useState } from "react";
import getAddOnStyle from "./getAddOn.module.scss";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants/appRoutes";
import { getSubscriptionPlans } from "@/services/accountService";

export default function GetAddOn() {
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
    <>
      <div className={getAddOnStyle.GetOnAddCard}>
        <div className={getAddOnStyle.GetOnAddFlex}>
          <div className={getAddOnStyle.GetOnAddDetails}>
            <Image
              src="/images/account/add-on-img.svg"
              alt="get add on"
              width={134}
              height={94}
            />
            <div className={getAddOnStyle.GetAddTitle}>
              <h3>Want to Connect more Social Accounts?</h3>
              <p>Pay $ 29 to add upto 5 more social accounts.</p>
            </div>
          </div>
          <div className={getAddOnStyle.GetOnAddBtn}>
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
      </div>
    </>
  );
}
