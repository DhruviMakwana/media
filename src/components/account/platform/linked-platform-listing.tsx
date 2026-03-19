"use client";
import React, { use, useState } from "react";
import Image from "next/image";
import dashboardStyle from "../../../styles/account.module.scss";
import linkPlatformStyle from "../../../styles/dbLinkedPlatform.module.scss";
import Link from "next/link";
import {
  Button,
  Col,
  Container,
  Dropdown,
  Pagination,
  Row,
  Tab,
  Tabs,
} from "react-bootstrap";
import PaginationItem from "../pagination/pagination";
import AddCategoryModal from "./categoryModal";
import NoCategory from "../no-data/noCategory";
import LinkedCategoryListing from "./category/category-list";

export default function LinkedPlatformListing() {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);
  return (
    <>
      <section className={`${dashboardStyle.dashboardSection}`}>
        <div className={dashboardStyle.dashboardHeader}>
          <Container fluid>
            <div className={dashboardStyle.dashboardHeaderGroup}>
              <h2>Linked Platforms</h2>
              <Dropdown>
                <Dropdown.Toggle
                  variant="light"
                  id="dropdown-basic"
                  className="customBtnToggle btn btn-theme btn-add"
                >
                  Add-New
                  <Image
                    src="/images/account/btn-arrow-down.svg"
                    alt="plus"
                    width={24}
                    height={24}
                  />
                </Dropdown.Toggle>

                <Dropdown.Menu className="customMenu">
                  <Dropdown.Item href="#/account">Account</Dropdown.Item>
                  <Dropdown.Item
                    href="#/category"
                    onClick={() => setShowModal(true)}
                  >
                    Category
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <AddCategoryModal
                show={showModal}
                handleClose={() => setShowModal(false)}
              />
            </div>
          </Container>
        </div>

        <div className={`${dashboardStyle.dashboardContent} p-0`}>
          <Container fluid className="px-0">
            <div className={dashboardStyle.dbContentTitle}>
              <Link href="#" className={dashboardStyle.dbContentTitleLink}>
                <Image
                  src="/images/sidebar/icons/arrow-left.svg"
                  alt="arrow"
                  width={24}
                  height={24}
                ></Image>
                Linked Platforms
              </Link>

              <Dropdown className={` ${dashboardStyle.addBtnMobile}`}>
                <Dropdown.Toggle
                  variant="light"
                  id="dropdown-basic"
                  className="customBtnToggle btn btn-theme btn-add"
                >
                  Add-New
                  <Image
                    src="/images/account/btn-arrow-down.svg"
                    alt="plus"
                    width={24}
                    height={24}
                  />
                </Dropdown.Toggle>

                <Dropdown.Menu className="customMenu">
                  <Dropdown.Item href="#/account">Account</Dropdown.Item>
                  <Dropdown.Item
                    href="#/category"
                    onClick={() => setShowModal(true)}
                  >
                    Category
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
            {/* Tabs */}
            <Tabs
              defaultActiveKey="AllPlatforms"
              id="uncontrolled-tab-example"
              className="tabList"
            >
              <Tab
                eventKey="AllPlatforms"
                title="All Platforms"
                className={`tabContent ${linkPlatformStyle.linkedPlatformsTab}`}
              >
                <div className="tabContentChild">
                  <div className={linkPlatformStyle.linkedPlatformsMain}>
                    <Container fluid className="px-0">
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/whatsapp.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/linkedin.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/instagram.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/dropbox.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/messenger.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/facebook.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/facebook.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/facebook.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/facebook.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/facebook.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/facebook.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className={linkPlatformStyle.linkedPlatformsCard}>
                        <div className={linkPlatformStyle.PlatformsCardFlex}>
                          <div className={linkPlatformStyle.platformCardDetail}>
                            <Image
                              src="/images/account/avatar.png"
                              alt="avatar"
                              width={48}
                              height={48}
                              className={linkPlatformStyle.platformCardAvatar}
                            />
                            <div className={linkPlatformStyle.PlatformCardName}>
                              <h3>
                                <div
                                  className={linkPlatformStyle.PlatformCardImg}
                                >
                                  <Image
                                    src="/images/account/facebook.svg"
                                    alt="whatsapp"
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                The Coninentals
                              </h3>
                              <p>@the-continentals-vlogs</p>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Followers</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformDateMsg}>
                              <span>Messages</span>
                              <p>5252</p>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/refresh.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Refresh
                              </Link>
                            </div>
                            <div className={linkPlatformStyle.PlatformBtn}>
                              <Link
                                href="#"
                                className={linkPlatformStyle.PlatformBtnLink}
                              >
                                <Image
                                  src="/images/account/unlink.svg"
                                  alt="refresh"
                                  width={24}
                                  height={24}
                                />
                                Unlink
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Container>
                  </div>
                  <PaginationItem
                    offset={0}
                    limit={10}
                    total={0}
                    setOffset={() => {}}
                  />
                </div>
              </Tab>
              <Tab
                eventKey="Categories"
                title="Categories"
                className={`tabContent`}
              >
                <div className="tabContentChild ">
                  <LinkedCategoryListing />
                  <PaginationItem
                    offset={0}
                    limit={10}
                    total={0}
                    setOffset={() => {}}
                  />
                </div>
              </Tab>
            </Tabs>
          </Container>
        </div>
      </section>
    </>
  );
}
