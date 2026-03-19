import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, Container } from "react-bootstrap";
import BreadcrumbItem from "react-bootstrap/BreadcrumbItem";
import dashboardStyle from "@/styles/account.module.scss";

interface HeaderBreadCrumbProps {
  title: string;
  backUrl: string;
  path?: { label: string; href?: string }[];
}

export default function DashboardHeaderBreadCrumb({
  title,
  backUrl,
  path = [],
}: HeaderBreadCrumbProps) {
  return (
    <div className={dashboardStyle.dashboardHeader}>
      <Container fluid className="px-0">
        <div className={dashboardStyle.dashboardHeaderGroup}>
          <div className={dashboardStyle.breadcrumbGroupMain}>
            <Link href={backUrl} className={dashboardStyle.breadcrumbBackArrow}>
              <Image
                src="/images/account/arrow-left-detail.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </Link>

            <div className={dashboardStyle.breadcrumbGroup}>
              <Breadcrumb className="customBreadcrumb">
                {path.map((item, index) => (
                  <BreadcrumbItem
                    key={index}
                    href={item?.href ?? "#"}
                  >
                    {item?.label}
                  </BreadcrumbItem>
                ))}
              </Breadcrumb>
              <h2>{title}</h2>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
