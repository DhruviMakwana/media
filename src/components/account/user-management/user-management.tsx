"use client";
import React, { useState } from "react";
import { Container } from "react-bootstrap";
import UserListing from "./user-listing";
import InviteUserModal from "./invite-user-modal";
import dashboardStyle from "@/styles/account.module.scss";

export default function UserManagement() {
  const [inviteModalShow, setInviteModalShow] = useState(false);

  return (
    <>
      <section className={dashboardStyle.dashboardSection}>
        <div className={dashboardStyle.dashboardHeader}>
          <Container fluid>
            <div className={dashboardStyle.dashboardHeaderGroup}>
              <h2>User Management</h2>
            </div>
          </Container>
        </div>
        <UserListing setInviteModalShow={setInviteModalShow} />
      </section>
      <InviteUserModal
        show={inviteModalShow}
        onHide={() => setInviteModalShow(false)}
      />
    </>
  );
}
