export interface ISignUpForm {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirm_password: string;
}
export interface ILoginForm {
  email: string;
  password: string;
}

export interface IForgotPasswordForm {
  email: string;
}
export interface IOtpForm {
  otp: string;
}

export interface IResendOtpForm {
  email: string;
  otp: string;
  extra_key: string;
}

export interface IResetPasswordForm {
  new_password1: string;
  new_password2: string;
}

export interface IUserInvitationForm {
  first_name: string;
  last_name: string;
  password: string;
  confirm_password: string;
}
