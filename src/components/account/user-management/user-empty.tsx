"use client";
import React from "react";
import Image from "next/image";
import { Button } from "react-bootstrap";
import dbemptyStyle from "@/styles/dbempty.module.scss";

export default function UserEmpty({
  setInviteModalShow,
}: {
  setInviteModalShow: any;
}) {
  return (
    <>
      <div className="empty-tab">
        <div className={dbemptyStyle["empty-section"]}>
          <div className={dbemptyStyle["card"]}>
            <div className={dbemptyStyle["card-img"]}>
              <Image
                src="/images/user-mangement/empty-img.svg"
                width={203}
                height={118}
                alt="empty-img"
              />
            </div>
            <div className={dbemptyStyle["card-content"]}>
              <h3>Let's bring your Team together</h3>
              <p>Invite colleagues and manage their roles and permissions.</p>
              <Button
                onClick={() => setInviteModalShow(true)}
                className={`${dbemptyStyle["emptyBtn"]} btn btn-theme btn btn-primary`}
              >
                Invite Users
                <Image
                  src="/images/landing-page/arrow-white.svg"
                  width={20}
                  height={20}
                  alt="arrow"
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
