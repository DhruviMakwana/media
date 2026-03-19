"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import sidebarStyle from "./sidebar.module.scss";
import Link from "next/link";
import { Dropdown, Offcanvas } from "react-bootstrap";
import inboxCardStyle from "./InboxCard/InboxCard.module.scss";
import FilterSidebar from "./filter";
import { ROUTES } from "@/constants/appRoutes";

export default function InboxSidebar({
  isDesktop,
  showInboxSidebar,
  closeInboxSidebar,
  closeMainSidebar,
}: {
  isDesktop?: boolean;
  showInboxSidebar?: boolean;
  closeInboxSidebar?: () => void;
  closeMainSidebar?: () => void;
}) {
  // Inbox Sidebar

  const [showInbox, setShowInbox] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  const handleCloseSidebar = () => {
    if (!isDesktop) {
      setShowInbox(false);
      if (closeInboxSidebar) {
        closeInboxSidebar();
      }
    }
  };

  const handleInboxClick = () => {
    handleCloseSidebar();
    if (closeMainSidebar) {
      closeMainSidebar();
    }
  };

  useEffect(() => {
    if (showInboxSidebar) {
      setShowInbox(true);
    }
    else{
      setShowInbox(false);
      setShowFilter(false);
    }
  }, [showInboxSidebar]);

  return (
    <>
      {/* Inbox sidebar */}
      <Offcanvas
        show={showInbox}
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
              {!showFilter ? (
                <>
                  {/* Search */}
                  <div className={sidebarStyle.StickyDivMain}>
                    <div className={sidebarStyle.StickyDiv}>
                      {/* <div className={sidebarStyle.SidebarBackMain}>
                        <Link href="#" className="sidebarBackBtn">
                          <Image
                            src="/images/sidebar/icons/arrow-left-2.svg"
                            alt="back"
                            width={12}
                            height={12}
                          />
                          Back to Inbox
                        </Link>
                      </div> */}
                      <div className={`${sidebarStyle.inboxSidebarHead}`}>
                        <Dropdown className="inboxSidebarSortMenu">
                          <Dropdown.Toggle
                            variant="light"
                            id="dropdown-basic"
                            className="inboxSidebarSort"
                          >
                            <Link href="#">
                              <Image
                                src="/images/sidebar/sort.svg"
                                alt="filter"
                                width={18}
                                height={18}
                                className="sort-inactive"
                              />
                              <Image
                                src="/images/inbox/sort-red.svg"
                                alt="filter"
                                width={18}
                                height={18}
                                className="sort-active"
                              />
                            </Link>
                          </Dropdown.Toggle>

                          <Dropdown.Menu className="customMenu">
                            <Dropdown.Item href="#" className="active">
                              <div className="customSort">
                                <p>Newest First</p>
                                <div className="sortingImg">
                                  <Image
                                    src="/images/inbox/tick-circle.svg"
                                    alt="sort"
                                    width={18}
                                    height={18}
                                    className="inactive"
                                  />
                                  <Image
                                    src="/images/inbox/tick-circle-red.svg"
                                    alt="sort"
                                    width={18}
                                    height={18}
                                    className="active"
                                  />
                                </div>
                              </div>
                            </Dropdown.Item>
                            <Dropdown.Item href="#/category">
                              <div className="customSort">
                                <p>Oldest First</p>
                                <div className="sortingImg">
                                  <Image
                                    src="/images/inbox/tick-circle.svg"
                                    alt="sort"
                                    width={18}
                                    height={18}
                                    className="inactive"
                                  />
                                  <Image
                                    src="/images/inbox/tick-circle-red.svg"
                                    alt="sort"
                                    width={18}
                                    height={18}
                                    className="active"
                                  />
                                </div>
                              </div>
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                        <div className={`sidebarSearch`}>
                          <input
                            type="text"
                            placeholder="Search"
                            className="sidebarSearchInput"
                          />
                          <button className="sidebarSearchBtn">
                            <Image
                              src="/images/inbox/search.svg"
                              alt="search"
                              width={14}
                              height={14}
                            />
                          </button>
                        </div>
                        <Link
                          href="#"
                          className="inboxSidebarFilter"
                          onClick={() => {
                            setShowFilter(true);
                          }}
                        >
                          <Image
                            src="/images/sidebar/filter-square.svg"
                            alt="sort"
                            width={18}
                            height={18}
                          />
                        </Link>
                      </div>
                    </div>
                    <div className={`${sidebarStyle.inboxSidebarCardList}`}>
                      <Link
                        href={ROUTES.DASHBOARD_ROUTES.INBOX}
                        className={`${inboxCardStyle.inboxSidebarCard} ${inboxCardStyle.active} `}
                        onClick={handleInboxClick}
                      >
                        <div
                          className={`${inboxCardStyle.inboxSidebarCardTitle}`}
                        >
                          <div
                            className={`${inboxCardStyle.inboxSidebarCardName}`}
                          >
                            <Image
                              src="/images/sidebar/icons/inbox-facebook.svg"
                              alt="facebook"
                              width={18}
                              height={18}
                            />
                            <h6>/ jeremylevy</h6>
                          </div>
                          <div className={`${inboxCardStyle.rightBox}`}>
                            <div
                              className={`${inboxCardStyle.activeDot}`}
                            ></div>
                            <div
                              className={`${inboxCardStyle.messageBox} ${inboxCardStyle.message}`}
                            >
                              <Image
                                src="/images/inbox/message-text.svg"
                                alt="message"
                                width={18}
                                height={18}
                              />
                            </div>
                          </div>
                        </div>
                        <div className={`${inboxCardStyle.postComment}`}>
                          <div className={`${inboxCardStyle.postCommentGroup}`}>
                            <Image
                              src="/images/inbox/avatar.png"
                              alt="avatar"
                              width={22}
                              height={22}
                            />
                            <p className={`${inboxCardStyle.postCommentHead}`}>
                              Theresa Webb <span>added a comment.</span>
                            </p>
                          </div>
                          <p className={`${inboxCardStyle.postCommentText}`}>
                            🚴‍♀️🌳 Biking in the park is so refreshing. I always
                            feel energized afterward! 🌞💦
                          </p>
                        </div>

                        <div className={`${inboxCardStyle.inboxSentiment}`}>
                          <Dropdown className="SentimentDropdown active">
                            <Dropdown.Toggle
                              id="dropdown-button-dark-example1"
                              variant="secondary"
                              className="Sentiment-dropdown-toggle"
                            >
                              <div className="dropdown-toggle-text">
                                <Image
                                  src="/images/inbox/smileys.svg"
                                  alt="arrow"
                                  width={15}
                                  height={15}
                                />
                                <span>Sentiment</span>
                              </div>
                              <Image
                                src="/images/inbox/arrow-down.svg"
                                alt="arrow"
                                width={12}
                                height={12}
                                className="arrow-icon"
                              />
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="Sentiment-dropdown-menu">
                              <Dropdown.Item
                                href="#/action-1"
                                className="active"
                              >
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/negative.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Negative</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/neutral.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Neutral</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                          <span className={`${inboxCardStyle.cardTime}`}>
                            05 Mins Ago
                          </span>
                        </div>
                      </Link>
                      <Link
                        href={ROUTES.DASHBOARD_ROUTES.INBOX}
                        className={`${inboxCardStyle.inboxSidebarCard} `}
                        onClick={handleInboxClick}
                      >
                        <div
                          className={`${inboxCardStyle.inboxSidebarCardTitle}`}
                        >
                          <div
                            className={`${inboxCardStyle.inboxSidebarCardName}`}
                          >
                            <Image
                              src="/images/sidebar/icons/inbox-facebook.svg"
                              alt="facebook"
                              width={18}
                              height={18}
                            />
                            <h6>/ jeremylevy</h6>
                          </div>
                          <div className={`${inboxCardStyle.rightBox}`}>
                            <div
                              className={`${inboxCardStyle.activeDot}`}
                            ></div>
                            <div
                              className={`${inboxCardStyle.messageBox} ${inboxCardStyle.message}`}
                            >
                              <Image
                                src="/images/inbox/message-text.svg"
                                alt="message"
                                width={18}
                                height={18}
                              />
                            </div>
                          </div>
                        </div>
                        <div className={`${inboxCardStyle.postComment}`}>
                          <div className={`${inboxCardStyle.postCommentGroup}`}>
                            <Image
                              src="/images/inbox/avatar.png"
                              alt="avatar"
                              width={22}
                              height={22}
                            />
                            <p className={`${inboxCardStyle.postCommentHead}`}>
                              Theresa Webb <span>added a comment.</span>
                            </p>
                          </div>
                          <p className={`${inboxCardStyle.postCommentText}`}>
                            🚴‍♀️🌳 Biking in the park is so refreshing. I always
                            feel energized afterward! 🌞💦
                          </p>
                        </div>

                        <div className={`${inboxCardStyle.inboxSentiment}`}>
                          <Dropdown className="SentimentDropdown">
                            <Dropdown.Toggle
                              id="dropdown-button-dark-example1"
                              variant="secondary"
                              className="Sentiment-dropdown-toggle"
                            >
                              <div className="dropdown-toggle-text">
                                <Image
                                  src="/images/inbox/smileys.svg"
                                  alt="arrow"
                                  width={15}
                                  height={15}
                                />
                                <span>Sentiment</span>
                              </div>
                              <Image
                                src="/images/inbox/arrow-down.svg"
                                alt="arrow"
                                width={12}
                                height={12}
                                className="arrow-icon"
                              />
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="Sentiment-dropdown-menu">
                              <Dropdown.Item
                                href="#/action-1"
                                className="active"
                              >
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/negative.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Negative</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/neutral.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Neutral</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                          <span className={`${inboxCardStyle.cardTime}`}>
                            05 Mins Ago
                          </span>
                        </div>
                      </Link>
                      <Link
                        href={ROUTES.DASHBOARD_ROUTES.INBOX}
                        className={`${inboxCardStyle.inboxSidebarCard} `}
                        onClick={handleInboxClick}
                      >
                        <div
                          className={`${inboxCardStyle.inboxSidebarCardTitle}`}
                        >
                          <div
                            className={`${inboxCardStyle.inboxSidebarCardName}`}
                          >
                            <Image
                              src="/images/sidebar/icons/inbox-facebook.svg"
                              alt="facebook"
                              width={18}
                              height={18}
                            />
                            <h6>/ jeremylevy</h6>
                          </div>
                          <div className={`${inboxCardStyle.rightBox}`}>
                            <div
                              className={`${inboxCardStyle.activeDot}`}
                            ></div>
                            <div
                              className={`${inboxCardStyle.messageBox} ${inboxCardStyle.notification}`}
                            >
                              <Image
                                src="/images/inbox/notification.svg"
                                alt="message"
                                width={18}
                                height={18}
                              />
                            </div>
                          </div>
                        </div>
                        <div className={`${inboxCardStyle.postComment}`}>
                          <div className={`${inboxCardStyle.postCommentGroup}`}>
                            <Image
                              src="/images/inbox/avatar.png"
                              alt="avatar"
                              width={22}
                              height={22}
                            />
                            <p className={`${inboxCardStyle.postCommentHead}`}>
                              Theresa Webb <span>added a comment.</span>
                            </p>
                          </div>
                          <p className={`${inboxCardStyle.postCommentText}`}>
                            🚴‍♀️🌳 Biking in the park is so refreshing. I always
                            feel energized afterward! 🌞💦
                          </p>
                        </div>

                        <div className={`${inboxCardStyle.inboxSentiment}`}>
                          <Dropdown className="SentimentDropdown">
                            <Dropdown.Toggle
                              id="dropdown-button-dark-example1"
                              variant="secondary"
                              className="Sentiment-dropdown-toggle"
                            >
                              <div className="dropdown-toggle-text">
                                <Image
                                  src="/images/inbox/smileys.svg"
                                  alt="arrow"
                                  width={15}
                                  height={15}
                                />
                                <span>Sentiment</span>
                              </div>
                              <Image
                                src="/images/inbox/arrow-down.svg"
                                alt="arrow"
                                width={12}
                                height={12}
                                className="arrow-icon"
                              />
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="Sentiment-dropdown-menu">
                              <Dropdown.Item
                                href="#/action-1"
                                className="active"
                              >
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/negative.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Negative</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/neutral.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Neutral</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                          <span className={`${inboxCardStyle.cardTime}`}>
                            05 Mins Ago
                          </span>
                        </div>
                      </Link>
                      <Link
                        href={ROUTES.DASHBOARD_ROUTES.INBOX}
                        className={`${inboxCardStyle.inboxSidebarCard} `}
                        onClick={handleInboxClick}
                      >
                        <div
                          className={`${inboxCardStyle.inboxSidebarCardTitle}`}
                        >
                          <div
                            className={`${inboxCardStyle.inboxSidebarCardName}`}
                          >
                            <Image
                              src="/images/sidebar/icons/inbox-facebook.svg"
                              alt="facebook"
                              width={18}
                              height={18}
                            />
                            <h6>/ jeremylevy</h6>
                          </div>
                          <div className={`${inboxCardStyle.rightBox}`}>
                            <div
                              className={`${inboxCardStyle.activeDot}`}
                            ></div>
                            <div
                              className={`${inboxCardStyle.messageBox} ${inboxCardStyle.send}`}
                            >
                              <Image
                                src="/images/inbox/send.svg"
                                alt="message"
                                width={18}
                                height={18}
                              />
                            </div>
                          </div>
                        </div>
                        <div className={`${inboxCardStyle.postComment}`}>
                          <div className={`${inboxCardStyle.postCommentGroup}`}>
                            <Image
                              src="/images/inbox/avatar.png"
                              alt="avatar"
                              width={22}
                              height={22}
                            />
                            <p className={`${inboxCardStyle.postCommentHead}`}>
                              Theresa Webb <span>added a comment.</span>
                            </p>
                          </div>
                          <p className={`${inboxCardStyle.postCommentText}`}>
                            🚴‍♀️🌳 Biking in the park is so refreshing. I always
                            feel energized afterward! 🌞💦
                          </p>
                        </div>

                        <div className={`${inboxCardStyle.inboxSentiment}`}>
                          <Dropdown className="SentimentDropdown">
                            <Dropdown.Toggle
                              id="dropdown-button-dark-example1"
                              variant="secondary"
                              className="Sentiment-dropdown-toggle"
                            >
                              <div className="dropdown-toggle-text">
                                <Image
                                  src="/images/inbox/smileys.svg"
                                  alt="arrow"
                                  width={15}
                                  height={15}
                                />
                                <span>Sentiment</span>
                              </div>
                              <Image
                                src="/images/inbox/arrow-down.svg"
                                alt="arrow"
                                width={12}
                                height={12}
                                className="arrow-icon"
                              />
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="Sentiment-dropdown-menu">
                              <Dropdown.Item
                                href="#/action-1"
                                className="active"
                              >
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/negative.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Negative</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/neutral.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Neutral</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                          <span className={`${inboxCardStyle.cardTime}`}>
                            05 Mins Ago
                          </span>
                        </div>
                      </Link>
                      <Link
                        href={ROUTES.DASHBOARD_ROUTES.INBOX}
                        className={`${inboxCardStyle.inboxSidebarCard} `}
                        onClick={handleInboxClick}
                      >
                        <div
                          className={`${inboxCardStyle.inboxSidebarCardTitle}`}
                        >
                          <div
                            className={`${inboxCardStyle.inboxSidebarCardName}`}
                          >
                            <Image
                              src="/images/sidebar/icons/inbox-facebook.svg"
                              alt="facebook"
                              width={18}
                              height={18}
                            />
                            <h6>/ jeremylevy</h6>
                          </div>
                          <div className={`${inboxCardStyle.rightBox}`}>
                            <div
                              className={`${inboxCardStyle.activeDot}`}
                            ></div>
                            <div
                              className={`${inboxCardStyle.messageBox} ${inboxCardStyle.send}`}
                            >
                              <Image
                                src="/images/inbox/send.svg"
                                alt="message"
                                width={18}
                                height={18}
                              />
                            </div>
                          </div>
                        </div>
                        <div className={`${inboxCardStyle.postComment}`}>
                          <div className={`${inboxCardStyle.postCommentGroup}`}>
                            <Image
                              src="/images/inbox/avatar.png"
                              alt="avatar"
                              width={22}
                              height={22}
                            />
                            <p className={`${inboxCardStyle.postCommentHead}`}>
                              Theresa Webb <span>added a comment.</span>
                            </p>
                          </div>
                          <p className={`${inboxCardStyle.postCommentText}`}>
                            🚴‍♀️🌳 Biking in the park is so refreshing. I always
                            feel energized afterward! 🌞💦
                          </p>
                        </div>

                        <div className={`${inboxCardStyle.inboxSentiment}`}>
                          <Dropdown className="SentimentDropdown">
                            <Dropdown.Toggle
                              id="dropdown-button-dark-example1"
                              variant="secondary"
                              className="Sentiment-dropdown-toggle"
                            >
                              <div className="dropdown-toggle-text">
                                <Image
                                  src="/images/inbox/smileys.svg"
                                  alt="arrow"
                                  width={15}
                                  height={15}
                                />
                                <span>Sentiment</span>
                              </div>
                              <Image
                                src="/images/inbox/arrow-down.svg"
                                alt="arrow"
                                width={12}
                                height={12}
                                className="arrow-icon"
                              />
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="Sentiment-dropdown-menu">
                              <Dropdown.Item
                                href="#/action-1"
                                className="active"
                              >
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/positive.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Positive</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/negative.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Negative</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-1">
                                <div className="dropdown-item-text">
                                  <div className="auto-assigned">
                                    <Image
                                      src="/images/inbox/auto-assign.svg"
                                      alt="arrow"
                                      width={12}
                                      height={12}
                                    />
                                    <span>Auto Assigned</span>
                                  </div>
                                  <div className="dropdown-item-text-group">
                                    <Image
                                      src="/images/inbox/neutral.svg"
                                      alt="arrow"
                                      width={15}
                                      height={15}
                                    />
                                    <span>Neutral</span>
                                  </div>
                                </div>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                          <span className={`${inboxCardStyle.cardTime}`}>
                            05 Mins Ago
                          </span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </>
              ) : (
                <FilterSidebar
                  closeFilter={() => {
                    setShowFilter(false);
                  }}
                />
              )}
            </div>
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}
