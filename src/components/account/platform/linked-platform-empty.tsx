"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import linkPlatformStyle from "@/styles/dbLinkedPlatform.module.scss";
import dashboardStyle from "@/styles/account.module.scss";
import Link from "next/link";
import { Button, Col, Container, Row } from "react-bootstrap";
import { ISocialPlatformProvider } from "@/types/platform.types";
import { PLATFORM_IMAGES } from "@/constants/platforms";
import {
  getConnectionUrl,
  getSocialPlatforms,
} from "@/services/socialPlatformService";
import { enqueueSnackbar } from "notistack";
import Loader from "@/components/ui/loader/loader";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/appRoutes";
import { useWidth } from "@/hooks/useWidth";

interface LinkedPlatformEmptyProps {
  title: string;
  subtitle: string;
}

export default function LinkedPlatformEmpty({
  title,
  subtitle,
}: LinkedPlatformEmptyProps) {
  const router = useRouter();
  const screenWidth = useWidth();

  const [selected, setSelected] = useState<ISocialPlatformProvider>();

  const [socialPlatforms, setSocialPlatforms] = useState<
    ISocialPlatformProvider[]
  >([]);

  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    getPlatforms()
      .then((data) => {
        const results = data?.results || [];
        setSocialPlatforms(results);
        setSelected(results[0]);
      })
      .catch((error) => {
        enqueueSnackbar(error?.message, { variant: "error" });
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const getPlatforms = async () => {
    return await getSocialPlatforms();
  };

  const getPlatformConnectionURL = async () => {
    try {
      setLoading(true);
      const response = await getConnectionUrl(selected?.provider || "");
      const data =
        response?.data && Array.isArray(response?.data) ? response?.data : [];
      if (data?.length) {
        const connect_url = data[0]?.connect_url || false;
        if (connect_url) {
          // openOAuthPopup(connect_url);
          window.location.href = connect_url;
          setLoading(false);
        }
      }
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
      setLoading(false);
    }
  };

  const openOAuthPopup = (connectUrl: string) => {
    const isDesktop = screenWidth >= 1024;

    if (isDesktop) {
      const width = 500;
      const height = 600;

      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;

      const popup = window.open(
        connectUrl,
        "oauthConnect",
        `width=${width},height=${height},left=${left},top=${top}`
      );

      if (!popup) {
        window.location.href = connectUrl;
      }
    } else {
      window.location.href = connectUrl;
    }
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.origin) return;

      const { source, success, message } = event.data || {};
      if (source !== "oauth-redirect") return;

      enqueueSnackbar(message, {
        variant: success ? "success" : "error",
      });

      router.push(ROUTES.ACCOUNT_ROUTES.LINKED_PLATFORMS);
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <>
      {loading && <Loader />}
      <div className={`${dashboardStyle.dashboardContent} p-0`}>
        <Container fluid className={`${dashboardStyle.dbContainer} px-0`}>
          <div className={linkPlatformStyle.platformsEmptyDiv}>
            <div className={linkPlatformStyle.platformsEmptyTitle}>
              <h2>{title}</h2>
              <p>{subtitle}</p>
            </div>
            <div className={linkPlatformStyle.platformsEmptyCardRow}>
              <Row className="g-lg-4 g-3">
                {socialPlatforms?.map((item, index) => (
                  <SocialPlatformCard
                    key={index}
                    data={item}
                    isSelected={selected?.provider === item?.provider}
                    setSelected={setSelected}
                  />
                ))}
              </Row>
            </div>
            <div className={linkPlatformStyle.btnGroup}>
              <Button
                size="lg"
                className="btn btn-theme"
                onClick={getPlatformConnectionURL}
              >
                Connect Account
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}

function SocialPlatformCard({
  data,
  isSelected,
  setSelected,
}: {
  data: ISocialPlatformProvider;
  isSelected: boolean;
  setSelected: (account: ISocialPlatformProvider) => void;
}) {
  return (
    <Col lg={4} md={4} sm={6} xs={6}>
      <Link
        href="#"
        className={`${linkPlatformStyle.platformsEmptyCard} ${
          isSelected ? `${linkPlatformStyle.active}` : ""
        }`}
        onClick={() => setSelected(data)}
      >
        <div className={linkPlatformStyle.platformsEmptyCardImg}>
          <Image
            src={PLATFORM_IMAGES[data?.provider] || ""}
            alt="google"
            width={33}
            height={33}
          ></Image>
        </div>
        <div className={linkPlatformStyle.platformsEmptyCardText}>
          <h3>{data?.name}</h3>
        </div>
      </Link>
    </Col>
  );
}
