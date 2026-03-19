import apiClient from "@/lib/apiClient";
import { API_ROUTES } from "@/constants/apiRoutes";
import {
  ISocialPlatformProvider,
  ISocialPlatfrom,
} from "@/types/platform.types";
import { mockApiResponse } from "@/lib/utils/mockApiResponse";

const CONNECTED_ACCOUNTS: ISocialPlatfrom[] = [
  {
    id: 1,
    name: "Bruce Wayne",
    profile_name: "@brucewayne12",
    profile_image:
      "https://ui-avatars.com/api/?name=Bruce+Wayne&background=random",
    provider: "meta_facebook",
    followers: 578,
    messages: 2390,
  },
  {
    id: 2,
    name: "Mark Taylor",
    profile_name: "@thisismarktaylor",
    profile_image:
      "https://ui-avatars.com/api/?name=Mark+Taylor&background=random",
    provider: "whatsapp",
    followers: 8912,
    messages: 96567,
  },
  {
    id: 3,
    name: "Keith Lee",
    profile_name: "@leekeith",
    profile_image:
      "https://ui-avatars.com/api/?name=Keith+Lee&background=random",
    provider: "linkedin",
    followers: 12,
    messages: 90,
  },
  {
    id: 4,
    name: "Micheal Jordan",
    profile_name: "@jordanMicheal",
    profile_image:
      "https://ui-avatars.com/api/?name=Micheal+Jordan&background=random",
    provider: "messenger",
    followers: 809,
    messages: 1854,
  },
  {
    id: 5,
    name: "Chris Martin",
    profile_name: "@martin12",
    profile_image:
      "https://ui-avatars.com/api/?name=Chris+Martin&background=random",
    provider: "meta_instagram",
    followers: 1902,
    messages: 75671,
  },
];

const SOCIAL_PLATFORM_PROVIDERS: ISocialPlatformProvider[] = [
  {
    id: 1,
    name: "Facebook",
    provider: "meta_facebook",
  },
  {
    id: 2,
    name: "LinkedIn",
    provider: "linkedin",
  },
  {
    id: 3,
    name: "Google My Business",
    provider: "google-business",
  },
  {
    id: 4,
    name: "Instagram",
    provider: "meta_instagram",
  },
  {
    id: 5,
    name: "Facebook Messenger",
    provider: "messenger",
  },
  {
    id: 6,
    name: "Whatsapp",
    provider: "whatsapp",
  },
];

export const getSocialPlatforms = async () => {
  const response = await apiClient.get(
    API_ROUTES.SOCIAL_PLATFORM.GET_SOCIAL_PLATFORMS
  );

  const data = response?.data;

  return {
    ...data,
    results: data?.results?.length ? data?.results : SOCIAL_PLATFORM_PROVIDERS,
  };
};

export const getUserConnectedPlatforms = async (
  limit: number = 10,
  offset: number = 0
) => {
  const response = await apiClient.get(
    API_ROUTES.SOCIAL_PLATFORM.GET_CONNECTED_PLATFORMS(limit, offset)
  );

  const data = response?.data;

  return {
    ...data,
    results: data?.results || [],
  };
};

export const getUserConnectedPlatformsById = async (
  platform: string,
  external_ref_id: string
) => {
  const response = await apiClient.get(
    API_ROUTES.SOCIAL_PLATFORM.GET_CONNECTED_PLATFORMS_BY_ID(platform, external_ref_id)
  );

  const data = response?.data;

  return data;
};

export const unlinkConnectedPlatformsById = async (
  platform: string,
  external_ref_id: string
) => {
  const response = await apiClient.delete(
    API_ROUTES.SOCIAL_PLATFORM.UNLINK_CONNECTED_PLATFORMS_BY_ID(platform, external_ref_id)
  );

  const data = response?.data;

  return data;
};

export const getConnectionUrl = async (platform: string) => {
  const response = await apiClient.get(
    API_ROUTES.SOCIAL_PLATFORM.GET_CONNECTION_URL(platform)
  );

  const data = response?.data;

  return data;
};
