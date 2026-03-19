export const ROUTES = {
  AUTH: {
    LOGIN: "/login",
    SIGNUP: "/signup",
    FORGOT_PASSWORD: "/forgot-password",
    FORGOT_PASSWORD_SUCCESS: "/forgot-password-success",
    SET_NEW_PASSWORD: "/set-new-password",
    VERIFICATION: "/verification",
  },
  DASHBOARD: "/dashboard",
  DASHBOARD_ROUTES: {
    INBOX: "/dashboard/inbox",
  },
  ACCOUNT_ROUTES: {
    PROFILE: "/account/profile",
    PASSWORD: "/account/password",
    LINKED_PLATFORMS: "/account/linked-platform",
    ADD_NEW_PLATFORM: "/account/linked-platform/add",
    SUBSCRIPTION: "/account/subscription-plan",
    SUBSCRIPTION_PLAN_CHANGE: "/account/subscription-plan/change",
    SUBSCRIPTION_ORDER_SUCCESS: "/account/subscription-plan/payment-success",
    SUBSCRIPTION_ORDER_FAILURE: "/account/subscription-plan/payment-failure",
    SUBSCRIPTION_ORDER_SUMMARY: "/account/subscription-plan/summary",
    USER_MANAGEMENT: "/account/user-management",
    SETTINGS: "/account/settings",
  },
};
