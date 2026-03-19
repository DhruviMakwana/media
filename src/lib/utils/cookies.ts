// utils/cookies.ts

type CookieOptions = {
  path?: string;
  expires?: Date | string;
  maxAge?: number; // in seconds
  secure?: boolean;
  sameSite?: "Strict" | "Lax" | "None";
};

export function setCookie(
  name: string,
  value: string,
  options: CookieOptions = {}
): void {
  if (typeof document === "undefined") return;

  let cookieStr = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (options.path) cookieStr += `; path=${options.path}`;
  if (options.expires) {
    const exp =
      typeof options.expires === "string"
        ? options.expires
        : options.expires.toUTCString();
    cookieStr += `; expires=${exp}`;
  }
  if (options.maxAge) cookieStr += `; max-age=${options.maxAge}`;
  if (options.secure) cookieStr += `; secure`;
  if (options.sameSite) cookieStr += `; samesite=${options.sameSite}`;

  document.cookie = cookieStr;
}

export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;

  const match = document.cookie.match(
    new RegExp("(^| )" + encodeURIComponent(name) + "=([^;]+)")
  );
  return match ? decodeURIComponent(match[2]) : null;
}

export function deleteCookie(name: string, path = "/"): void {
  setCookie(name, "", {
    path,
    expires: new Date(0), // Sets it to the Unix epoch
  });
}

export function clearCookies(): void {
  const cookies = document.cookie.split(";");

  for (const cookie of cookies) {
    const [name] = cookie.split("=");
    document.cookie = `${name.trim()}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
    document.cookie = `${name.trim()}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;domain=${window.location.hostname}`;
    document.cookie = `${name.trim()}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;domain=.${window.location.hostname}`;
  }
}
