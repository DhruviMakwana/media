const API_VERSION = "v1";
const ROUTE_SLUG = `api/${API_VERSION}`;

const MODULES = {
  USER: "user",
  SOCIAL_PLATFORM: "social_platform",
  PAYMENT: "payment",
  SUBSCRIPTION: "subscription",
  USER_MANAGEMENT: "user",
};

export const API_ROUTES = {
  AUTH: {
    LOGIN: `${MODULES.USER}/${ROUTE_SLUG}/login/`,
    LOGOUT: `${MODULES.USER}/${ROUTE_SLUG}/logout/`,
    REFRESH_TOKEN: `${MODULES.USER}/${ROUTE_SLUG}/token/refresh/`,
    REGISTER: `${MODULES.USER}/${ROUTE_SLUG}/signup/`,
    FORGOT_PASSWORD: (email: string) =>
      `${MODULES.USER}/${ROUTE_SLUG}/forgot-password/?email=${email}`,
    VERIFY_OTP: `${MODULES.USER}/${ROUTE_SLUG}/verify-otp/`,
    RESEND_OTP: `${MODULES.USER}/${ROUTE_SLUG}/resend-otp/`,
    VERIFY_TOKEN: (userId: string, token: string) =>
      `${MODULES.USER}/${ROUTE_SLUG}/verify/${userId}/${token}/`,
    RESET_PASSWORD: (userId: string, token: string) =>
      `${MODULES.USER}/${ROUTE_SLUG}/verify/${userId}/${token}/`,
    PROVIDERS: `${MODULES.USER}/${ROUTE_SLUG}/providers/`,
  },
  CONTACT: {
    CONTACT_US: `${MODULES.USER}/${ROUTE_SLUG}/contact_us/`,
  },
  USER: {
    GET_USER_DETAIL: `${MODULES.USER}/${ROUTE_SLUG}/profile/`,
    UPDATE_USER_DETAIL: `${MODULES.USER}/${ROUTE_SLUG}/profile/`,
    SET_USER_PASSWORD: `${MODULES.USER}/${ROUTE_SLUG}/set-password/`,
    RESET_USER_PASSWORD: `${MODULES.USER}/${ROUTE_SLUG}/reset-password/`,
    DELETE_USER_ACCOUNT: `${MODULES.USER}/${ROUTE_SLUG}/profile/`,
  },
  SOCIAL_PLATFORM: {
    GET_SOCIAL_PLATFORMS: `${MODULES.SOCIAL_PLATFORM}/${ROUTE_SLUG}/platforms/`,
    GET_CONNECTION_URL: (platform: string) =>
      `${MODULES.SOCIAL_PLATFORM}/${ROUTE_SLUG}/platforms/${platform}/connect/`,
    GET_CONNECTED_PLATFORMS: (limit?: number, offset?: number) =>
      `${MODULES.SOCIAL_PLATFORM}/${ROUTE_SLUG}/user-platforms/?limit=${limit}&offset=${offset}`,
    GET_CONNECTED_PLATFORMS_BY_ID: (
      platform: string,
      external_ref_id: string
    ) =>
      `${MODULES.SOCIAL_PLATFORM}/${ROUTE_SLUG}/user-platforms/${platform}/${external_ref_id}/`,
    UNLINK_CONNECTED_PLATFORMS_BY_ID: (
      platform: string,
      external_ref_id: string
    ) =>
      `${MODULES.SOCIAL_PLATFORM}/${ROUTE_SLUG}/user-platforms/${platform}/${external_ref_id}/unlink/`,
  },
  SUBSCRIPTION: {
    GET_SUBSCRIPTION_PLANS: `${MODULES.PAYMENT}/${ROUTE_SLUG}/plans/`,
    GET_SUBSCRIPTION_PLANS_BY_ID: `${MODULES.PAYMENT}/${ROUTE_SLUG}/plans/`,
    GET_SUBSCRIPTION_PLAN: `${MODULES.SUBSCRIPTION}/${ROUTE_SLUG}/subscriptions/`,
    INVOICES: `${MODULES.SUBSCRIPTION}/${ROUTE_SLUG}/invoice/`,
    CHECKOUT: `${MODULES.SUBSCRIPTION}/${ROUTE_SLUG}/checkout/`,
    CANCEL_SUBSCRIPTION: `${MODULES.SUBSCRIPTION}/${ROUTE_SLUG}/cancel_subscription/`,
    UPGRADE_SUBSCRIPTION: `${MODULES.SUBSCRIPTION}/${ROUTE_SLUG}/upgrade_subscription/`,
    DOWNGRADE_SUBSCRIPTION: `${MODULES.SUBSCRIPTION}/${ROUTE_SLUG}/downgrade_subscription/`,
    DOWNLOAD_INVOICE_PDF: (id: string) => `${MODULES.SUBSCRIPTION}/${ROUTE_SLUG}/transaction_invoice/${id}/`,
  },
  USER_MANAGEMENT: {
    ADD_INVITATIONS: `${MODULES.USER_MANAGEMENT}/${ROUTE_SLUG}/invitations/`,
    GET_INVITED_USERS: `${MODULES.USER_MANAGEMENT}/${ROUTE_SLUG}/invitations/`,
    DELETE_INVITED_USER: (token: string) =>
      `${MODULES.USER_MANAGEMENT}/${ROUTE_SLUG}/invitations/${token}/`,
    RESEND_INVITED_USER: `${MODULES.USER_MANAGEMENT}/${ROUTE_SLUG}/invitations/`,
    GET_INVITED_USER: (token: string) =>
      `${MODULES.USER_MANAGEMENT}/${ROUTE_SLUG}/invitations/${token}/`,
    SET_INVITED_USER: `${MODULES.USER}/${ROUTE_SLUG}/signup/`,
    GET_CONNECTED_USERS: `${MODULES.USER_MANAGEMENT}/${ROUTE_SLUG}/invitations/accepted_invitations/`,
    DELETE_CONNECTED_USER: (token: string) =>
      `${MODULES.USER_MANAGEMENT}/${ROUTE_SLUG}/invitations/${token}/remove_user/`,
    UPDATE_CONNECTED_USER: (token: string) =>
      `${MODULES.USER_MANAGEMENT}/${ROUTE_SLUG}/invitations/${token}/`,
  }
};
