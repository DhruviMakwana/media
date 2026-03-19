export interface ISocialPlatfrom {
  id: number;
  name: string;
  profile_name: string;
  profile_image: string;
  provider: string;
  followers: number;
  messages: number;
}

export interface ISocialPlatformProvider {
  id: number;
  name: string;
  provider: string;
}
