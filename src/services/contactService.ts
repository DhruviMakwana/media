import { API_ROUTES } from "@/constants/apiRoutes";
import apiClient from "@/lib/apiClient";
import { IContactForm, IEmailSubscriptionForm } from "@/types/contact.types";

export const contactUs = async (data: IContactForm | IEmailSubscriptionForm) => {
  const response = await apiClient.post(API_ROUTES.CONTACT.CONTACT_US, data);
  return response.data;
};