import apiClient from "@/lib/apiClient";
import { ISignUpForm, ILoginForm, IOtpForm, IResendOtpForm, IResetPasswordForm } from "@/types/auth.types";
import { API_ROUTES } from "@/constants/apiRoutes";

export const signUpUser = async (data: ISignUpForm) => {
  const response = await apiClient.post(API_ROUTES.AUTH.REGISTER, data);
  return response.data;
};

export const forgotPassword = async(email: string) => {
  const response = await apiClient.get(API_ROUTES.AUTH.FORGOT_PASSWORD(email), {});
  return response.data;
}

export const loginUser = async (data: ILoginForm) => {
    const response = await apiClient.post(API_ROUTES.AUTH.LOGIN, data);
    return response.data;
}

export const logOutUser = async () => {
    const response = await apiClient.post(API_ROUTES.AUTH.LOGOUT);
    return response.data;
}

export const deleteUser = async () => {
    const response = await apiClient.delete(API_ROUTES.USER.DELETE_USER_ACCOUNT);
    return response.data;
}

export const verifyOtp = async (data: IOtpForm) => {
    const response = await apiClient.post(API_ROUTES.AUTH.VERIFY_OTP, data);
    return response.data;
}

export const resendOtp = async (data: IResendOtpForm) => {
    const response = await apiClient.post(API_ROUTES.AUTH.RESEND_OTP, data);
    return response.data;
}

export const resetPassword = async(userId: string, token: string, data: IResetPasswordForm) => {
  const response = await apiClient.post(API_ROUTES.AUTH.RESET_PASSWORD(userId,token), data);
  return response.data;
}

export const verifyResetPasswordToken = async(userId: string, token: string) => {
  const response = await apiClient.get(API_ROUTES.AUTH.VERIFY_TOKEN(userId,token));
  return response.data;
}
export const fetchProviders = async () => {
    const response = await apiClient.get(API_ROUTES.AUTH.PROVIDERS);
    return response.data;
}
