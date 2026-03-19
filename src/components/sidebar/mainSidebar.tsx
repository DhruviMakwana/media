"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import sidebarStyle from "./sidebar.module.scss";
import Link from "next/link";
import { Button, Container, Offcanvas } from "react-bootstrap";
import { ROUTES } from "@/constants/appRoutes";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { IUserProfile } from "@/types/account.types";
import AccountSidebar from "./accountSidebar";
import InboxSidebar from "./inboxSidebar";
import { useWidth } from "@/hooks/useWidth";

const RESPONSIVE_WIDTH = 992;

export default function MainSidebar() {
  const width = useWidth();

  const user: IUserProfile = useAppSelector((state) => state.account);

  const [showSidebar, setShowSidebar] = useState(false);

  // Sidebar

  const handleShowSidebar = () => {
    setShowSidebar(true);
  };

  // Account Sidebar
  const [showAccount, setShowAccount] = useState(false);
  const [showInbox, setShowInbox] = useState(false);
  
  const handleCloseAccount = () => {
    setShowAccount(false);
    setShowSidebar(false);
  };

  const handleShowAccount = () => {
    setShowInbox(false);
    setShowAccount(true);
  };

  const handleShowInbox = () => {
    setShowInbox(true);
    setShowAccount(false);
  };

  const pathname = usePathname();
  const getActiveClass = (path: string) => {
    if (pathname === path) {
      return sidebarStyle.active;
    }
    if(path == ROUTES.ACCOUNT_ROUTES.ADD_NEW_PLATFORM) return "";
    if (pathname.startsWith("/account") && path.startsWith("/account")) {
      return sidebarStyle.active;
    }
    return "";
  };

  const isDesktop = useMemo(() => {
    return width > RESPONSIVE_WIDTH;
  }, [width]);

  useEffect(() => {
    if (isDesktop) {
      if (pathname.startsWith("/account")) {
        setShowAccount(true);
      } else if (pathname.startsWith("/dashboard/inbox")) {
        setShowInbox(true);
      } else {
        setShowAccount(false);
        setShowInbox(false);
      }
    }
  }, [pathname, isDesktop]);

  return (
    <>
      {/* Sidebar */}
      <Offcanvas
        show={showSidebar}
        onHide={handleCloseAccount}
        className={sidebarStyle.offcanvasSidebarMini}
        responsive="lg"
      >
        <Offcanvas.Header className={` ${sidebarStyle.offcanvasSidebarHeder}`}>
          <Offcanvas.Title className={` ${sidebarStyle.offcanvasSidebarTitle}`}>
            <Link
              href={ROUTES.DASHBOARD}
              className={`${sidebarStyle.asideLogoWrap}`}
            >
              <Image
                src="/images/sidebar/mobile-logo.svg"
                alt="Logo"
                width={142}
                height={50}
              />
            </Link>
            <button
              className={sidebarStyle.closeButton}
              aria-label="Close menu"
              onClick={handleCloseAccount}
            >
              <Image
                src="/images/sidebar/icons/close-circle.svg"
                alt="Close"
                width={24}
                height={24}
              />
            </button>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className={`${sidebarStyle.offcanvasSidebarBody} p-0`}>
          <div className={sidebarStyle.sidenav}>
            <div className={sidebarStyle.sidenavMain}>
              <Link
                href={ROUTES.DASHBOARD}
                className={sidebarStyle.sidenavLogo}
              >
                <Image
                  src="/images/sidebar/logo.svg"
                  alt="Logo"
                  width={40}
                  height={44}
                />
              </Link>
            </div>
            <div className={sidebarStyle.sidenavChild}>
              <ul className={sidebarStyle.sidenavMenu}>
                <li>
                  {/* for desktop */}
                  <Link
                    href={ROUTES.DASHBOARD_ROUTES.INBOX}
                    className={`${
                      sidebarStyle.sidenavMenuLinkDesktop
                    } ${getActiveClass(ROUTES.DASHBOARD_ROUTES.INBOX)}`}
                    onClick={handleShowInbox}
                  >
                    <div className={sidebarStyle.sidenavIcons}>
                      <Image
                        src="/images/sidebar/direct-inbox.svg"
                        alt="direct inbox"
                        width={32}
                        height={32}
                        className={sidebarStyle.inactiveIcons}
                      />
                      <Image
                        src="/images/sidebar/icons/inbox-active.svg"
                        alt="direct inbox"
                        width={32}
                        height={32}
                        className={sidebarStyle.activeIcons}
                      />
                    </div>
                    <span> Inbox</span>
                    <div className={sidebarStyle.menuItemIcon}>
                      <Image
                        src="/images/sidebar/arrow-right.svg"
                        alt="password"
                        width={16}
                        height={16}
                        className={sidebarStyle.IconInActiveImg}
                      />
                      <Image
                        src="/images/sidebar/icons/arrow-right-active.svg"
                        alt="password"
                        width={16}
                        height={16}
                        className={sidebarStyle.IconActiveImg}
                      />
                    </div>
                  </Link>
                  {/* for mobile */}
                  <Button
                    className={`${sidebarStyle.sidenavMenuLinkMobile} ${getActiveClass(ROUTES.DASHBOARD_ROUTES.INBOX)}`}
                    onClick={handleShowInbox}
                  >
                    <div className={sidebarStyle.sidenavIcons}>
                      <Image
                        src="/images/sidebar/direct-inbox.svg"
                        alt="direct inbox"
                        width={32}
                        height={32}
                        className={sidebarStyle.inactiveIcons}
                      />
                      <Image
                        src="/images/sidebar/icons/inbox-active.svg"
                        alt="direct inbox"
                        width={32}
                        height={32}
                        className={sidebarStyle.activeIcons}
                      />
                    </div>
                    <span> Inbox</span>
                    <div className={sidebarStyle.menuItemIcon}>
                      <Image
                        src="/images/sidebar/arrow-right.svg"
                        alt="password"
                        width={16}
                        height={16}
                        className={sidebarStyle.IconInActiveImg}
                      />
                      <Image
                        src="/images/sidebar/icons/arrow-right-active.svg"
                        alt="password"
                        width={16}
                        height={16}
                        className={sidebarStyle.IconActiveImg}
                      />
                    </div>
                  </Button>
                </li>
                <li>
                  <Link href={ROUTES.ACCOUNT_ROUTES.ADD_NEW_PLATFORM} onClick={()=>{
                    setShowSidebar(false)
                  }} className={`${getActiveClass(ROUTES.ACCOUNT_ROUTES.ADD_NEW_PLATFORM)}`}>
                    <div className={sidebarStyle.sidenavIcons}>
                      <Image
                        src="/images/sidebar/add-item.svg"
                        alt="direct inbox"
                        width={32}
                        height={32}
                        className={sidebarStyle.inactiveIcons}
                      />
                      <Image
                        src="/images/sidebar/icons/add-channel-active.svg"
                        alt="direct inbox"
                        width={32}
                        height={32}
                        className={sidebarStyle.activeIcons}
                      />
                    </div>
                    <span> Add Channel</span>
                    <div className={sidebarStyle.menuItemIcon}>
                      <Image
                        src="/images/sidebar/arrow-right.svg"
                        alt="password"
                        width={16}
                        height={16}
                        className={sidebarStyle.IconInActiveImg}
                      />
                      <Image
                        src="/images/sidebar/icons/arrow-right-active.svg"
                        alt="password"
                        width={16}
                        height={16}
                        className={sidebarStyle.IconActiveImg}
                      />
                    </div>
                  </Link>
                </li>
              </ul>

              <div className={sidebarStyle.sidenavAccount}>
                {/* for desktop account btn */}
                <Link
                  href={ROUTES.ACCOUNT_ROUTES.PROFILE}
                  className={`${sidebarStyle.accountLink} ${getActiveClass(
                    ROUTES.ACCOUNT_ROUTES.PROFILE
                  )} ${sidebarStyle.accountLinkDesktop}`}
                  onClick={handleShowAccount}
                >
                  <div className={sidebarStyle.account}>
                    <Image
                      src={user?.profile_image || "/images/sidebar/avatar2.png"}
                      alt="avatar"
                      width={40}
                      height={40}
                    />
                  </div>
                  <p>Accounts</p>
                  <div className={sidebarStyle.menuItemIcon}>
                    <Image
                      src="/images/sidebar/arrow-right.svg"
                      alt="password"
                      width={16}
                      height={16}
                      className={sidebarStyle.IconInActiveImg}
                    />
                    <Image
                      src="/images/sidebar/icons/arrow-right-active.svg"
                      alt="password"
                      width={16}
                      height={16}
                      className={sidebarStyle.IconActiveImg}
                    />
                  </div>
                </Link>
                {/* for mobile account btn */}
                <Button
                  className={`${sidebarStyle.accountLink} ${getActiveClass(
                    ROUTES.ACCOUNT_ROUTES.PROFILE
                  )} ${sidebarStyle.accountLinkMobile}`}
                  onClick={handleShowAccount}
                >
                  <div className={sidebarStyle.account}>
                    <Image
                      src={user?.profile_image || "/images/sidebar/avatar2.png"}
                      alt="avatar"
                      width={40}
                      height={40}
                    />
                  </div>
                  <p>Accounts</p>
                  <div className={sidebarStyle.menuItemIcon}>
                    <Image
                      src="/images/sidebar/arrow-right.svg"
                      alt="password"
                      width={16}
                      height={16}
                      className={sidebarStyle.IconInActiveImg}
                    />
                    <Image
                      src="/images/sidebar/icons/arrow-right-active.svg"
                      alt="password"
                      width={16}
                      height={16}
                      className={sidebarStyle.IconActiveImg}
                    />
                  </div>
                </Button>
                {/* for mobile account btn */}
              </div>
            </div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      {/* hamburger */}

      <div className={sidebarStyle.dashboardHeaderMobile}>
        <Container fluid>
          <div className={sidebarStyle.dashboardHeaderGroupMobile}>
            <Link href={ROUTES.DASHBOARD}>
              <Image
                src="/images/sidebar/mobile-logo.svg"
                alt="Logo"
                width={142}
                height={50}
                className={sidebarStyle.dashboardMobileLogo}
              ></Image>
            </Link>
            <button
              className={sidebarStyle.mobileAsideMenuHamburger}
              onClick={handleShowSidebar}
              aria-label="Open menu"
            >
              <Image
                src="/images/sidebar/icons/hamburger.svg"
                alt="Menu"
                width={24}
                height={24}
              />
            </button>
          </div>
        </Container>
      </div>

      {showAccount && (
        <AccountSidebar
          isDesktop={isDesktop}
          showAccountSidebar={showAccount}
          closeAccountSidebar={() => {
            setShowAccount(false);
          }}
          closeMainSidebar={() => {
            setShowSidebar(false);
          }}
        />
      )}

      {showInbox && (
        <InboxSidebar
          isDesktop={isDesktop}
          showInboxSidebar={showInbox}
          closeInboxSidebar={() => {
            setShowInbox(false);
          }}
          closeMainSidebar={() => {
            setShowSidebar(false);
          }}
        />
      )}
    </>
  );
}
