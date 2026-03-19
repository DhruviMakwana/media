import apiClient from "@/lib/apiClient";
import { API_ROUTES } from "@/constants/apiRoutes";
import { IUserInvitationForm } from "@/types/auth.types";

export const addNewInvitations = async (data: any) => {
  const response = await apiClient.post(
    API_ROUTES.USER_MANAGEMENT.ADD_INVITATIONS,
    data
  );
  return response.data;
};

export const getInvitedUsersList = async (params: any) => {
  const response = await apiClient.get(
    API_ROUTES.USER_MANAGEMENT.GET_INVITED_USERS,
    { params: params }
  );
  const data = response?.data;

  const results = data?.results;

  return {
    ...data,
    results: results || [],
  };
};

export const deleteInvitedUserById = async (token: string) => {
  const response = await apiClient.delete(
    API_ROUTES.USER_MANAGEMENT.DELETE_INVITED_USER(token)
  );
  const data = response?.data;

  return data;
};

export const resendInvitationUserById = async (data: any) => {
  const response = await apiClient.post(
    API_ROUTES.USER_MANAGEMENT.RESEND_INVITED_USER,
    data
  );

  return response?.data;
};

export const verifyUserInvitationToken = async (token: string) => {
  const response = await apiClient.get(
    API_ROUTES.USER_MANAGEMENT.GET_INVITED_USER(token)
  );
  return response.data;
};

export const setInvitedUser = async (
  data: IUserInvitationForm
) => {
  const response = await apiClient.post(
    API_ROUTES.USER_MANAGEMENT.SET_INVITED_USER,
    data
  );
  return response.data;
};

export const getConnectedUsersList = async (params: any) => {

  const response = await apiClient.get(
    API_ROUTES.USER_MANAGEMENT.GET_CONNECTED_USERS,
    { params: params }
  );
  const data = response?.data;

  let results = data?.results;

  results = results?.map((r: any)=>{
    const invited_user = r?.invited_user || {}
    return {
      id: r?.token,
      token: r?.token,
      name: invited_user?.first_name + " " + invited_user?.last_name,
      email: invited_user?.email,
      profileImage: invited_user?.profile_image || null,
      role: r?.role_on_join,
      status: r?.status || false,
      isActive: r?.status || false
    }
  })

  return {
    ...data,
    results: results || [],
  };
};

export const deleteConnectedUserById = async (token: string) => {
  const response = await apiClient.delete(
    API_ROUTES.USER_MANAGEMENT.DELETE_CONNECTED_USER(token)
  );
  const data = response?.data;

  return data;
};


export const updateConnectedUserById = async (token: string, data: any) => {
  const response = await apiClient.patch(
    API_ROUTES.USER_MANAGEMENT.UPDATE_CONNECTED_USER(token),
    data
  );
  return response.data;
};
