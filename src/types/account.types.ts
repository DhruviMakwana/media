export interface IUserProfile {
  id?: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  subscription_details?: any[];
  is_verification_required?: boolean;
  profile_image?: string | undefined | null;
  set_password?: boolean;
}

export interface IProfileForm {
  first_name: string
  last_name: string
  email: string
}

export interface IAccountPasswordForm {
  current_password?: string;
  new_password: string;
  confirm_password: string;
}
