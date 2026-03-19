'use client';

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { enqueueSnackbar } from "notistack";
import Loader from "@/components/ui/loader/loader";

export default function OAuthRedirectHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const hasHandled = useRef(false);

  useEffect(() => {
    if (hasHandled.current) return;
    hasHandled.current = true;

    const success = searchParams.get("success") === "true";
    const message = searchParams.get("message") || "";
    const redirectUri = searchParams.get("redirect_url") || "/";

    if (typeof window !== "undefined") {
      if (window.opener) {
        window.opener.postMessage({ source: "oauth-redirect" , success, message }, window.origin);
        window.close(); // close popup
      } else {
        if (message) {
          enqueueSnackbar(message, {
            variant: success ? "success" : "error",
          });
        }

        setTimeout(() => {
          router.push(redirectUri);
        }, 500);
      }
    }
  }, [searchParams, router]);

  return <Loader />;
}
