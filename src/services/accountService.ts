import apiClient from "@/lib/apiClient";
import { API_ROUTES } from "@/constants/apiRoutes";

export const getUserProfile = async () => {
  const response = await apiClient.get(API_ROUTES.USER.GET_USER_DETAIL, {
    headers: {
    },
  });
  return response.data;
};

export const updateUserProfile = async (formData: FormData) => {
  const response = await apiClient.patch(API_ROUTES.USER.UPDATE_USER_DETAIL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const setUserPassword = async (data: any) => {
  const response = await apiClient.post(API_ROUTES.USER.SET_USER_PASSWORD, data);
  return response.data;
}

export const resetUserPassword = async (data: any) => {
  const response = await apiClient.post(API_ROUTES.USER.RESET_USER_PASSWORD, data);
  return response.data;
}

export const getSubscriptionPlans = async (data: any) => {
  const response = await apiClient.get(API_ROUTES.SUBSCRIPTION.GET_SUBSCRIPTION_PLANS, { params: data });
  return response.data;
}

export const getSubscriptionPlanById = async (id: any) => {

  const response = await apiClient.get(`${API_ROUTES.SUBSCRIPTION.GET_SUBSCRIPTION_PLANS_BY_ID}${id}/`);
  return response.data;
}
export const getSubscriptionPlan = async (id: any) => {

  const response = await apiClient.get(`${API_ROUTES.SUBSCRIPTION.GET_SUBSCRIPTION_PLAN}${id}/`);
  return response.data;
}

export const getInvoices = async (data: any) => {
  const response = await apiClient.get(API_ROUTES.SUBSCRIPTION.INVOICES, { params: data });
  return response.data;
}

export const checkOutPayment = async (data: any) => {
  const response = await apiClient.post(API_ROUTES.SUBSCRIPTION.CHECKOUT, data);
  return response.data;
}

export const cancelSubscription = async (data: any) => {
  const response = await apiClient.post(API_ROUTES.SUBSCRIPTION.CANCEL_SUBSCRIPTION, data);
  return response.data;
}

export const upgradeSubscription = async (data: any) => {
  const response = await apiClient.post(API_ROUTES.SUBSCRIPTION.UPGRADE_SUBSCRIPTION, data);
  return response.data;
}

export const downgradeSubscription = async (data: any) => {
  const response = await apiClient.post(API_ROUTES.SUBSCRIPTION.DOWNGRADE_SUBSCRIPTION, data);
  return response.data;
}

export const downloadInvoice = async (id: any) => {
  const response = await apiClient.get(API_ROUTES.SUBSCRIPTION.DOWNLOAD_INVOICE_PDF(id));
  return response.data;
}