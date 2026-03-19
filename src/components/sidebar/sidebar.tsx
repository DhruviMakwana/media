"use client";
import { useState } from "react";
import Image from "next/image";
import sidebarStyle from "./sidebar.module.scss";
import Link from "next/link";
import { Container, Offcanvas } from "react-bootstrap";

export default function Sidebar() {
  const [showSidebar, setShowSidebar] = useState(false);

  // Sidebar

  const handleCloseSidebar = () => setShowSidebar(false);
  const handleShowSidebar = () => setShowSidebar(true);

  // Account Sidebar
  const [showAccount, setShowAccount] = useState(false);
  const handleCloseAccount = () => setShowAccount(false);
  const handleShowAccount = () => setShowAccount(true);

  // Inbox Sidebar

  const [showInbox, setShowInbox] = useState(false);
  const handleCloseInbox = () => setShowInbox(false);
  const handleShowInbox = () => setShowInbox(true);

  return (
    <>
      {/* Sidebar */}
      <Offcanvas
        show={showAccount}
        onHide={handleCloseAccount}
        className={sidebarStyle.offcanvasSidebarMini}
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
              <Link href="#" className={sidebarStyle.sidenavLogo}>
                <Image
                  src="/images/sidebar/logo.svg"
                  alt="Logo"
                  width={40}
                  height={44}
                />
              </Link>
            </div>

            <ul className={sidebarStyle.sidenavMenu}>
              <li>
                <Link href="#home" onClick={handleShowInbox}>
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
              </li>
              <li>
                <Link href="#home">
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
              <Link
                href="#"
                className={`${sidebarStyle.accountLink} ${sidebarStyle.active}`}
                onClick={handleShowSidebar}
              >
                <div className={sidebarStyle.account}>
                  <Image
                    src="/images/sidebar/avatar.png"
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
            </div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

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

            <nav className={sidebarStyle.menu}>
              <ul>
                <li>
                  {/* add active class to active menu  (active) */}
                  <Link href="/account/profile">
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
                    href="/account/password"
                    // className={sidebarStyle.active}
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
                  <Link href="/account/linked-platform">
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
                  <Link href="#">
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
              </ul>
            </nav>

            <div className={sidebarStyle.asideBottom}>
              <p className={sidebarStyle.dangerZoneText}>DANGER ZONE</p>
              <ul>
                <li>
                  <Link href="#" onClick={handleShowAccount}>
                    <div className={sidebarStyle.menuItem}>
                      <Image
                        src="/images/sidebar/icons/profile-delete.svg"
                        alt="password"
                        width={24}
                        height={24}
                      />
                      <span>Delete Account</span>
                    </div>
                    <div className={sidebarStyle.menuItemIcon}>
                      <Image
                        src="/images/sidebar/icons/delete-arrow-right.svg"
                        alt="password"
                        width={16}
                        height={16}
                      />
                    </div>
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Inbox sidebar */}
      {/* add d-none css to hide*/}
      <Offcanvas
        show={showInbox}
        onHide={handleCloseInbox}
        className={` ${sidebarStyle.offcanvasSidebar} d-none`}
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
              onClick={handleCloseInbox}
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
          <div className={sidebarStyle.aside}>
            <div className={`${sidebarStyle.asideTitleHead}`}>
              <div className={`${sidebarStyle.asideTitleHeadGrp}`}>
                <h5 className={`${sidebarStyle.asideTitle}`}>Inbox</h5>
                <div className={`${sidebarStyle.asideSubtitle}`}>
                  <p>
                    Total Messages : <span>150</span>
                  </p>
                  <Link href="#" className={`${sidebarStyle.asideSync}`}>
                    <Image
                      src="/images/sidebar/icons/sync.svg"
                      alt="sync"
                      width={18}
                      height={18}
                    />
                  </Link>
                </div>
              </div>
            </div>
            <div className={`${sidebarStyle.inboxSidebarMenu}`}>
              <Link href="#" className={`${sidebarStyle.inboxSidebarBackBtn}`}>
                <Image
                  src="/images/sidebar/icons/arrow-left-2.svg"
                  alt="back"
                  width={12}
                  height={12}
                />
                Back to Inbox
              </Link>
              <div className={`${sidebarStyle.inboxSidebarHead}`}>
                <Link href="#" className={`${sidebarStyle.inboxSidebarSearch}`}>
                  <Image
                    src="/images/sidebar/icons/search.svg"
                    alt="search"
                    width={18}
                    height={18}
                  />
                </Link>
                <Link href="#" className={`${sidebarStyle.inboxSidebarFilter}`}>
                  <Image
                    src="/images/sidebar/icons/filter.svg"
                    alt="filter"
                    width={18}
                    height={18}
                  />
                </Link>
              </div>
              <div className={`${sidebarStyle.SidebarSearch}`}>
                <input
                  type="text"
                  placeholder="Search..."
                  className={`${sidebarStyle.SidebarSearchInput}`}
                />
                <Link href="#" className={`${sidebarStyle.SidebarSearchBtn}`}>
                  <Image
                    src="/images/sidebar/icons/search.svg"
                    alt="search"
                    width={18}
                    height={18}
                  />
                </Link>
              </div>
              <div className={`${sidebarStyle.inboxSidebarCardList}`}>
                <Link
                  href="#"
                  className={`${sidebarStyle.inboxSidebarCard} ${sidebarStyle.active}`}
                >
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-facebook.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-messenger.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-dropbox.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-instagram.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-linkedin.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-whatsapp.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-whatsapp.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>{" "}
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-whatsapp.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>{" "}
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-whatsapp.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>{" "}
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-whatsapp.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>{" "}
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-whatsapp.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>{" "}
                <Link href="#" className={`${sidebarStyle.inboxSidebarCard} `}>
                  <div className={`${sidebarStyle.inboxSidebarCardTitle}`}>
                    <div className={`${sidebarStyle.inboxSidebarCardName}`}>
                      <Image
                        src="/images/sidebar/icons/inbox-whatsapp.svg"
                        alt="facebook"
                        width={18}
                        height={18}
                      />
                      <h6>/ jeremylevy</h6>
                    </div>
                  </div>
                  <p className={`${sidebarStyle.inboxSidebarCardDec}`}>
                    When will the contract be sent?
                  </p>
                  <div className={`${sidebarStyle.inboxSidebarCardBtn}`}>
                    <div className={`${sidebarStyle.cardBtn}`}>Message</div>
                    <span className={`${sidebarStyle.cardTime}`}>
                      05 Mins Ago
                    </span>
                  </div>
                  <div className={`${sidebarStyle.activeDot}`}></div>
                </Link>
              </div>
            </div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Page mobile header with hamburger */}

      <div className={sidebarStyle.dashboardHeaderMobile}>
        <Container fluid>
          <div className={sidebarStyle.dashboardHeaderGroupMobile}>
            <Image
              src="/images/sidebar/mobile-logo.svg"
              alt="Logo"
              width={142}
              height={50}
              className={sidebarStyle.dashboardMobileLogo}
            ></Image>
            <button
              className={sidebarStyle.mobileAsideMenuHamburger}
              onClick={handleShowAccount}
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
    </>
  );
}
