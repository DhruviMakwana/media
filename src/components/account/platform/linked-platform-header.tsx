import React from "react";
import Image from "next/image";
import dashboardStyle from "../../../styles/account.module.scss";
import { Button, Container } from "react-bootstrap";
import Link from "next/link";
import { ROUTES } from "@/constants/appRoutes";

export default function LinkedPlatformHeader({
  isNew = false,
}: {
  isNew: boolean;
}) {
  return (
    <div className={dashboardStyle.dashboardHeader}>
      <Container fluid className="px-0">
        <div className={dashboardStyle.dashboardHeaderGroup}>
          <h2>Linked Platforms</h2>
          {isNew ? (
            <Link href={ROUTES.ACCOUNT_ROUTES.ADD_NEW_PLATFORM}>
              <Button className="btn btn-theme btn-add">
                Add New
                <Image
                  src="/images/sidebar/icons/add-circle.svg"
                  alt="plus"
                  width={24}
                  height={24}
                />
              </Button>
            </Link>
          ) : (
            <></>
          )}
        </div>
      </Container>
    </div>
  );
}
