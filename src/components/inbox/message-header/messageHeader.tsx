import React from "react";
import inboxCardStyle from "../../sidebar/InboxCard/InboxCard.module.scss";
import { Container } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";
import MessageHeaderStyle from "../message-header/MessageHeader.module.scss";

export default function MessageHeader() {
  return (
    <>
      <div className={MessageHeaderStyle.inboxHeader}>
        <Container fluid className="px-0">
          <div className={MessageHeaderStyle.inboxHeaderGroup}>
            <div className={MessageHeaderStyle.inboxHeaderImg}>
              <Link href="#" className={MessageHeaderStyle.inboxHeaderLink}>
                <span className={MessageHeaderStyle.inboxHeaderArrow}>
                  <Image
                    src="/images/inbox/arrow-left.svg"
                    alt="avatar"
                    width={24}
                    height={24}
                    className={MessageHeaderStyle.arrowImg} 
                  />
                </span>
               <Image
                      src="/images/inbox/profile-image-top.svg"
                      alt="avatar"
                      width={55}
                      height={55}
                  />
              </Link>
            </div>
           <div className={MessageHeaderStyle['message-right']}>
             <div className={MessageHeaderStyle.inboxHeadText}>
              <h3>Jonathan <span>sent you a message on</span></h3>
              <div className={`${inboxCardStyle.inboxSidebarCardName}`}>
                <Image
                  src="/images/sidebar/icons/inbox-facebook.svg"
                  alt="facebook"
                  width={18}
                  height={18}
                />
                <h6>/ silverlion355</h6>
              </div>
            </div>
               <p>05 Minutes Ago</p>
           </div>
        
          </div>
        </Container>
      </div>
    </>
  );
}
