"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Container } from "react-bootstrap";
import dashboardStyle from "@/styles/account.module.scss";
import linkPlatformStyle from "@/styles/dbLinkedPlatform.module.scss";
import LinkedPlatformEmpty from "./linked-platform-empty";
import { ISocialPlatfrom } from "@/types/platform.types";
import { PLATFORM_IMAGES } from "@/constants/platforms";
import {
  getUserConnectedPlatforms,
  getUserConnectedPlatformsById,
  unlinkConnectedPlatformsById,
} from "@/services/socialPlatformService";
import { enqueueSnackbar } from "notistack";
import Loader from "@/components/ui/loader/loader";
import CommonModal from "@/components/modal/CommonModal";

export default function ConnectedAccounts({
  setAccounts = undefined,
}: {
  setAccounts?: any;
}) {
  const [connectedAccounts, setConnectedAccounts] = useState<ISocialPlatfrom[]>(
    []
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [unlinkAccount, setUnlinkAccount] = useState<any>(null);

  useEffect(() => {
    setLoading(true);
    getPlatforms();
  }, []);

  const getPlatforms = async () => {
    try {
      setLoading(true);
      const data = await getUserConnectedPlatforms();
      const results = data?.results || [];
      setConnectedAccounts(results);
      if (setAccounts) {
        setAccounts(results);
      }
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const refreshPlatform = async (platform: string, external_ref_id: string) => {
    try {
      setLoading(true);
      const response = await getUserConnectedPlatformsById(
        platform,
        external_ref_id
      );

      const data = response?.data;

      if (!data?.id) return;

      const updatedAccounts = connectedAccounts?.map((account) => {
        if (account.id === data.id) {
          return data;
        }
        return account;
      });
      setConnectedAccounts([...updatedAccounts]);
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const unlinkPlatform = async (platform: string, external_ref_id: string) => {
    try {
      setLoading(true);
      await unlinkConnectedPlatformsById(platform, external_ref_id);
      enqueueSnackbar("Account unlinked successfully", { variant: "success" });
      setUnlinkAccount(null);
      await getPlatforms();
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <Loader />}
      {connectedAccounts?.length == 0 ? (
        <>
          <LinkedPlatformEmpty
            title="No platforms added yet."
            subtitle="Choose a service from listed below to 
connect it to Engage Beast"
          />
        </>
      ) : (
        <>
          <div className={`${dashboardStyle.dashboardContent} p-0`}>
            <Container fluid className={`${dashboardStyle.dbContainer} px-0`}>
              <div className={linkPlatformStyle.linkedPlatformsMain}>
                {connectedAccounts.map((item, index) => (
                  <ConnectedAccountRow
                    key={index}
                    data={item}
                    refreshPlatform={refreshPlatform}
                    setUnlinkAccount={setUnlinkAccount}
                  />
                ))}
              </div>
            </Container>
          </div>
          <CommonModal
            show={unlinkAccount}
            title="Unlink Platform"
            confirmButtonText="Yes, Unlink"
            description="Are you sure you want to unlink?"
            handleClose={() => setUnlinkAccount(false)}
            handleConfirm={() => {
              unlinkPlatform(
                unlinkAccount?.platform?.provider,
                unlinkAccount?.external_ref_id
              );
            }}
          />
        </>
      )}
    </>
  );
}

function ConnectedAccountRow({
  data,
  refreshPlatform,
  setUnlinkAccount,
}: {
  data: ISocialPlatfrom;
  refreshPlatform: (platform: string, external_ref_id: string) => void;
  setUnlinkAccount: (account: any) => void;
}) {
  if (!data) return null;
  return (
    <div className={linkPlatformStyle.linkedPlatformsCard}>
      <div className={linkPlatformStyle.PlatformsCardFlex}>
        <div className={linkPlatformStyle.platformCardDetail}>
          <Image
            src={
              data?.profile_image ||
              data?.metadata?.picture ||
              "/images/sidebar/avatar2.png"
            }
            alt="avatar"
            width={48}
            height={48}
            className={linkPlatformStyle.platformCardAvatar}
          />
          <div className={linkPlatformStyle.PlatformCardName}>
            <h3>
              <div className={linkPlatformStyle.PlatformCardImg}>
                <Image
                  src={PLATFORM_IMAGES[data?.platform?.provider] || ""}
                  alt={data?.platform?.provider}
                  width={16}
                  height={16}
                />
              </div>
              &nbsp;{data?.metadata?.name}
            </h3>
            <p>{`@${data?.metadata?.name}`}</p>
          </div>
        </div>
        <div className={linkPlatformStyle.PlatformCardData}>
          <div className={linkPlatformStyle.PlatformDateMsg}>
            <span>Followers</span>
            <p>{data?.followers || Math.floor(Math.random() * 1000)}</p>
          </div>
          <div className={linkPlatformStyle.PlatformDateMsg}>
            <span>Messages</span>
            <p>{data?.messages || Math.floor(Math.random() * 1000)}</p>
          </div>
          <div className={linkPlatformStyle.PlatformBtn}>
            <div
              className={linkPlatformStyle.PlatformBtnLink}
              onClick={() =>
                refreshPlatform(data?.platform?.provider, data?.external_ref_id)
              }
            >
              <Image
                src="/images/account/refresh.svg"
                alt="refresh"
                width={24}
                height={24}
              />
              Refresh
            </div>
          </div>
          <div className={linkPlatformStyle.PlatformBtn}>
            <div
              className={linkPlatformStyle.PlatformBtnLink}
              onClick={() => setUnlinkAccount(data)}
            >
              <Image
                src="/images/account/unlink.svg"
                alt="refresh"
                width={24}
                height={24}
              />
              Unlink
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
