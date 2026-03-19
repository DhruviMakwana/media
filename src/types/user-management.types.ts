export interface IInviteUserForm {
  invited_emails: string;
  role_to_join: string;
}

export interface IEditUserForm {
  name: string;
  role_to_join: string;
}

export interface IInviteUser {
  id?: string;
  token?: string;
  name?: string;
  invited_email?: string;
  profileImage?: string;
  role_on_join?: string;
  created?: string;
  expires_at?: string;
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  profileImage: string;
  role: string;
  isActive: boolean;
}
