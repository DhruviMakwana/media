import React from "react";
import inboxHeaderStyle from "./inboxHeader.module.scss";
import inboxCardStyle from "../../sidebar/InboxCard/InboxCard.module.scss";
import { Container } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";

export default function InboxHeder() {
  return (
    <>
      <div className={inboxHeaderStyle.inboxHeader}>
        <Container fluid className="px-0">
          <div className={inboxHeaderStyle.inboxHeaderGroup}>
            <div className={inboxHeaderStyle.inboxHeaderImg}>
              <Link href="#" className={inboxHeaderStyle.inboxHeaderLink}>
                <span className={inboxHeaderStyle.inboxHeaderArrow}>
                  <Image
                    src="/images/inbox/arrow-left.svg"
                    alt="avatar"
                    width={24}
                    height={24}
                    className={inboxHeaderStyle.arrowImg}
                  />
                </span>
                <Image
                  src="/images/inbox/hooks.png"
                  alt="avatar"
                  width={55}
                  height={55}
                />
              </Link>
            </div>
            <div className={inboxHeaderStyle.inboxHeadText}>
              <h3>Silver Lion Traders & Export PVT LTD</h3>
              <div className={`${inboxCardStyle.inboxSidebarCardName}`}>
                <Image
                  src="/images/sidebar/icons/inbox-facebook.svg"
                  alt="facebook"
                  width={18}
                  height={18}
                />
                <h6>/ jeremylevy</h6>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
