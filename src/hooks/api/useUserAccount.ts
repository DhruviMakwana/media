"use client";
import { useCallback, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { getSubscriptionPlan, getUserProfile } from "@/services/accountService";
import { setUser } from "@/store/slices/accountSlice";
import { setSubscriptionPlan } from "@/store/slices/subscriptionPlanSlice";
import { PLAN_SLUG_TYPES, PLAN_TYPES } from "@/constants/users";

function formatSubscriptionData(subscription_details: any) {
  const slug = subscription_details?.slug || subscription_details?.plan_details?.slug;
  const matchedSlug = Object.keys(PLAN_SLUG_TYPES).find((planSlug) => {
    return slug?.startsWith(planSlug);
  });
  const plan_type = matchedSlug ? PLAN_SLUG_TYPES[matchedSlug] : null;
  return {
    ...subscription_details,
    plan_type: plan_type || PLAN_TYPES.FREE,
  };
}

export const useUserAccount = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.account);
  const subscription = useAppSelector((state) => state.subscriptionPlan);

  const [loading, setLoading] = useState({
    user: true,
    subscription: false,
  });
  const [error, setError] = useState({
    user: null,
    subscription: null,
  });

  const refetchUser = useCallback(async () => {
    setLoading((prev) => ({ ...prev, user: true }));
    setError((prev) => ({ ...prev, user: null }));

    try {
      const userData = await getUserProfile();
      await dispatch(setUser(userData));
      setLoading((prev) => ({ ...prev, user: false }));
    } catch (err: any) {
      setError((prev) => ({
        ...prev,
        user: err?.message || "Failed to fetch user",
      }));
      setLoading((prev) => ({ ...prev, user: false }));
    }
  }, [dispatch]);

  const refetchSubscription = useCallback(
    async (subscriptionId: number | null | undefined) => {
      if (subscriptionId != 0 && !subscriptionId) return;

      setLoading((prev) => ({ ...prev, subscription: true }));
      setError((prev) => ({ ...prev, subscription: null }));

      try {
        const subData = await getSubscriptionPlan(subscriptionId);
        const formattedSubData = formatSubscriptionData(subData);
        await dispatch(setSubscriptionPlan(formattedSubData));
        setLoading((prev) => ({ ...prev, subscription: false }));
      } catch (err: any) {
        setError((prev) => ({
          ...prev,
          subscription: err?.message || "Failed to fetch subscription",
        }));
        setLoading((prev) => ({ ...prev, subscription: false }));
      }
    },
    [dispatch]
  );

  useEffect(() => {
    const init = async () => {
      await refetchUser();
    };
    init();
  }, [refetchUser]);

  useEffect(() => {
    const subscriptionId = user?.subscription_details?.id;
    refetchSubscription(subscriptionId);
  }, [user?.subscription_details?.id, refetchSubscription]);

  return {
    user,
    subscription,
    loading,
    error,
    refetchUser,
    refetchSubscription,
  };
};
