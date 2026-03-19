"use client";
import React, { use, useState } from "react";
import Image from "next/image";
import dashboardStyle from "../../../../styles/account.module.scss";
import linkPlatformStyle from "../../../../styles/dbLinkedPlatform.module.scss";
import Link from "next/link";
import {
  Breadcrumb,
  Button,
  Col,
  Container,
  Dropdown,
  Pagination,
  Row,
  Tab,
  Tabs,
} from "react-bootstrap";
import PaginationItem from "../../pagination/pagination";
import AddCategoryModal from "../categoryModal";
import CategoryCollaborators from "./collaborators";
import ConnectedChannels from "./connectedChannels";
import DeleteCategoryModal from "@/components/modal/categoryDeleteModal";
import { enqueueSnackbar } from "notistack";

export default function LinkedPlatformListDetails() {
  const [showModal, setShowModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);
  const handleDeleteCategory = async () => {
    try {
      console.log("delete category");
    } catch (error: any) {
      enqueueSnackbar(error.message, { variant: "error" });
    }
  };
  return (
    <>
      <section className={`${dashboardStyle.dashboardSection}`}>
        <div
          className={`${dashboardStyle.dashboardHeader} ${dashboardStyle.dashboardHeaderDetails}`}
        >
          <Container fluid>
            <div className={dashboardStyle.dashboardHeaderGroup}>
              <div className={dashboardStyle.breadcrumbGroupMain}>
                <Link href="#" className={dashboardStyle.breadcrumbBackArrow}>
                  <Image
                    src="/images/account/arrow-left-detail.svg"
                    alt="arrow"
                    width={24}
                    height={24}
                  />
                </Link>
                <div className={dashboardStyle.breadcrumbGroup}>
                  <Breadcrumb className="customBreadcrumb">
                    <Breadcrumb.Item href="#">Account</Breadcrumb.Item>
                    <Breadcrumb.Item href="#">Linked Platforms</Breadcrumb.Item>
                  </Breadcrumb>
                  <h2>Categories</h2>
                </div>
              </div>
            </div>
          </Container>
        </div>

        <div className={`${dashboardStyle.dashboardContent} p-0`}>
          <Container fluid className="px-0">
            <div className={dashboardStyle.dbContentTitle}>
              <div className={dashboardStyle.dashboardHeaderGroup}>
                <div className={dashboardStyle.breadcrumbGroupMain}>
                  <Link href="#" className={dashboardStyle.breadcrumbBackArrow}>
                    <Image
                      src="/images/account/arrow-left-detail.svg"
                      alt="arrow"
                      width={24}
                      height={24}
                    />
                  </Link>
                  <div className={dashboardStyle.breadcrumbGroup}>
                    <Breadcrumb className="customBreadcrumb">
                      <Breadcrumb.Item href="#">Account</Breadcrumb.Item>
                      <Breadcrumb.Item href="#">
                        Linked Platforms
                      </Breadcrumb.Item>
                    </Breadcrumb>
                    <h2>Categories</h2>
                  </div>
                </div>
              </div>
            </div>
            <div className={`${dashboardStyle.dashboardDetailsHeader}`}>
              <div className={`${dashboardStyle.detailsHeaderGroup}`}>
                <div className={dashboardStyle.detailsHeaderGroupLeft}>
                  <Link
                    href="#"
                    className={dashboardStyle.detailsHeaderImg}
                  ></Link>
                  <div className={dashboardStyle.detailsHeaderContent}>
                    <h3>EmailPreferences</h3>
                    <p>
                      Created On : <span>04-06-2025</span>
                    </p>
                  </div>
                </div>
                <div className={dashboardStyle.detailsHeaderGroupRight}>
                  <Dropdown>
                    <Dropdown.Toggle
                      variant="light"
                      id="dropdown-basic"
                      className="optionBtnToggle"
                    >
                      <Image
                        src="/images/account/more.svg"
                        alt="more"
                        width={20}
                        height={20}
                      />
                      Options
                    </Dropdown.Toggle>

                    <Dropdown.Menu className="customMenu">
                      <Dropdown.Item href="#/account">Edit</Dropdown.Item>
                      <Dropdown.Item
                        href="#/category"
                        onClick={() => setShowModal(true)}
                      >
                        Delete
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                  <Dropdown>
                    <Dropdown.Toggle
                      variant="light"
                      id="dropdown-basic"
                      className="customBtnToggle btn btn-theme btn-add-sm"
                    >
                      Add
                      <Image
                        src="/images/account/btn-arrow-down.svg"
                        alt="plus"
                        width={20}
                        height={20}
                      />
                    </Dropdown.Toggle>

                    <Dropdown.Menu className="customMenu">
                      <Dropdown.Item href="#/account">
                        Collaborator
                      </Dropdown.Item>
                      <Dropdown.Item href="#/category">Channel</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
            </div>
            {/* Tabs */}

            <Tabs
              defaultActiveKey="Collaborators"
              id="uncontrolled-tab-example"
              className="tabList"
            >
              <Tab
                eventKey="Collaborators"
                title="Collaborators"
                className={`tabContent ${linkPlatformStyle.linkedPlatformsTab}`}
              >
                <div className="tabContentChild2 ">
                  <CategoryCollaborators />
                  <PaginationItem
                    offset={0}
                    limit={10}
                    total={0}
                    setOffset={() => {}}
                  />
                </div>
              </Tab>
              <Tab
                eventKey="Connected Channels"
                title="Connected Channels"
                className={`tabContent`}
              >
                <div className="tabContentChild2 ">
                  <ConnectedChannels />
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
          <DeleteCategoryModal
            show={showModal}
            handleClose={() => setShowModal(false)}
            handleDelete={handleDeleteCategory}
          />
        </div>
      </section>
    </>
  );
}
