"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import sidebarStyle from "./sidebar.module.scss";
import Link from "next/link";
import { Offcanvas } from "react-bootstrap";
import LogoutModal from "../modal/logoutModal";
import { usePathname } from "next/navigation";
import { ROUTES } from "@/constants/appRoutes";
import { logoutUser } from "@/store/slices/accountSlice";
import { useAppDispatch } from "@/store/hooks";
import { enqueueSnackbar } from "notistack";
import { useRouter } from "next/navigation";
import { clearAllLocalStorage } from "@/lib/utils/localStorage";

export default function AccountSidebar({
  isDesktop,
  showAccountSidebar,
  closeAccountSidebar,
  closeMainSidebar,
}: {
  isDesktop?: boolean;
  showAccountSidebar?: boolean;
  closeAccountSidebar?: () => void;
  closeMainSidebar?: () => void;
}) {
  const [showSidebar, setShowSidebar] = useState(false);
  const pathname = usePathname();
  // Sidebar

  const handleCloseSidebar = () => {
    if (!isDesktop) {
      setShowSidebar(false);
      if (closeAccountSidebar) {
        closeAccountSidebar();
      }
    }
  };

  const handleMenuClick = () => {
    handleCloseSidebar();
    if (closeMainSidebar) {
      closeMainSidebar();
    }
  };

  // Logout Modal

  const [showModal, setShowModal] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const handleLogout = async () => {
    try {
      // await logOutUser();
      await dispatch(logoutUser());
      clearAllLocalStorage();
      enqueueSnackbar("Logout successfully", { variant: "success" });
      await router.push(ROUTES.AUTH.LOGIN);
      setShowModal(false);
    } catch (error: any) {
      enqueueSnackbar(error.message, { variant: "error" });
    }
  };

  const getActiveClass = (path: string) => {
    return pathname === path || pathname.startsWith(path)
      ? sidebarStyle.active
      : "";
  };

  useEffect(() => {
    if (showAccountSidebar) {
      setShowSidebar(true);
    }
  }, [showAccountSidebar]);

  return (
    <>
      {/* Account Sidebar */}
      <Offcanvas
        show={showSidebar}
        onHide={handleCloseSidebar}
        className={` ${sidebarStyle.offcanvasSidebar}`}
        responsive="lg"
      >
        <Offcanvas.Header className={` ${sidebarStyle.offcanvasSidebarHeder}`}>
          <Offcanvas.Title className={` ${sidebarStyle.offcanvasSidebarTitle}`}>
            <Link href="#" className={`${sidebarStyle.asideLogoWrap}`}>
              <Image
                src="/images/sidebar/mobile-logo.svg"
                alt="Logo"
                width={142}
                height={50}
              />
            </Link>
            <button
              className={sidebarStyle.closeButton}
              onClick={handleCloseSidebar}
              aria-label="Close menu"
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
          <aside className={sidebarStyle.aside}>
            <div className={sidebarStyle.asideTitleHead}>
              <h5 className={`${sidebarStyle.asideTitle}`}>Account Settings</h5>
            </div>

            <div className={sidebarStyle.menuChild}>
              <nav className={sidebarStyle.menu}>
                <ul>
                  <li>
                    {/* add active class to active menu  (active) */}
                    <Link
                      href={ROUTES.ACCOUNT_ROUTES.PROFILE}
                      className={getActiveClass(ROUTES.ACCOUNT_ROUTES.PROFILE)}
                      onClick={handleMenuClick}
                    >
                      <div className={sidebarStyle.menuItem}>
                        <Image
                          src="/images/sidebar/icons/profile.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconInActiveImg}
                        />
                        <Image
                          src="/images/sidebar/icons/profile-active.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconActiveImg}
                        />
                        <span>My Profile</span>
                      </div>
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
                  <li>
                    <Link
                      href={ROUTES.ACCOUNT_ROUTES.PASSWORD}
                      className={getActiveClass(ROUTES.ACCOUNT_ROUTES.PASSWORD)}
                      onClick={handleMenuClick}
                    >
                      <div className={sidebarStyle.menuItem}>
                        <Image
                          src="/images/sidebar/icons/password.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconInActiveImg}
                        />
                        <Image
                          src="/images/sidebar/icons/password-active.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconActiveImg}
                        />
                        <span>Change Password</span>
                      </div>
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
                  <li>
                    <Link
                      href={ROUTES.ACCOUNT_ROUTES.LINKED_PLATFORMS}
                      className={getActiveClass(
                        ROUTES.ACCOUNT_ROUTES.LINKED_PLATFORMS
                      )}
                      onClick={handleMenuClick}
                    >
                      <div className={sidebarStyle.menuItem}>
                        <Image
                          src="/images/sidebar/icons/linked.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconInActiveImg}
                        />
                        <Image
                          src="/images/sidebar/icons/linked-active.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconActiveImg}
                        />
                        <span>Linked Platforms</span>
                      </div>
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
                  <li>
                    <Link
                      href={ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION}
                      className={getActiveClass(
                        ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION
                      )}
                      onClick={handleMenuClick}
                    >
                      <div className={sidebarStyle.menuItem}>
                        <Image
                          src="/images/sidebar/icons/subscription.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconInActiveImg}
                        />
                        <Image
                          src="/images/sidebar/icons/subscription-active.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconActiveImg}
                        />
                        <span>My Subscriptions</span>
                      </div>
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
                  <li>
                    <Link
                      href={ROUTES.ACCOUNT_ROUTES.USER_MANAGEMENT}
                      className={getActiveClass(
                        ROUTES.ACCOUNT_ROUTES.USER_MANAGEMENT
                      )}
                      onClick={handleMenuClick}
                    >
                      <div className={sidebarStyle.menuItem}>
                        <Image
                          src="/images/sidebar/icons/user-management.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconInActiveImg}
                        />
                        <Image
                          src="/images/sidebar/icons/user-management-active-icon.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconActiveImg}
                        />
                        <span>User Management</span>
                      </div>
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
                  <li>
                    <Link
                      href={ROUTES.ACCOUNT_ROUTES.SETTINGS}
                      className={getActiveClass(ROUTES.ACCOUNT_ROUTES.SETTINGS)}
                      onClick={handleMenuClick}
                    >
                      <div className={sidebarStyle.menuItem}>
                        <Image
                          src="/images/sidebar/icons/setting-icon.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconInActiveImg}
                        />
                        <Image
                          src="/images/sidebar/icons/setting-sidebar-active-icon.svg"
                          alt="password"
                          width={24}
                          height={24}
                          className={sidebarStyle.IconActiveImg}
                        />
                        <span>Settings</span>
                      </div>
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
              </nav>

              <div className={sidebarStyle.asideBottom}>
                <ul>
                  <li>
                    <Link href="#" onClick={() => setShowModal(true)}>
                      <div className={sidebarStyle.menuItem}>
                        <Image
                          src="/images/sidebar/icons/profile-logout.svg"
                          alt="password"
                          width={24}
                          height={24}
                        />
                        <span>Logout</span>
                      </div>
                      {/* <div className={sidebarStyle.menuItemIcon}>
                      <Image
                        src="/images/sidebar/icons/delete-arrow-right.svg"
                        alt="password"
                        width={16}
                        height={16}
                      />
                    </div> */}
                    </Link>
                    <LogoutModal
                      show={showModal}
                      handleClose={() => setShowModal(false)}
                      handleLogout={handleLogout}
                    />
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
