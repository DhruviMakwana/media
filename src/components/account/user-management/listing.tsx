"use client";
import React, { useState } from "react";
import { Button, Container, Dropdown, Form, Modal } from "react-bootstrap";
import dashboardStyle from "../../../styles/account.module.scss";
import dblistingStyle from "../../../styles/dblisting.module.scss";
import Image from "next/image";
import Link from "next/link";
import { TextInput } from "@/components/ui/form/text-input";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import PaginationItem from "../pagination/pagination";
// import PaginationItem from "../pagination/pagination";



function MyVerticallyCenteredModal(props: any) {


  const [activeCard, setActiveCard] = useState("admin"); 
  return (
    <Modal
      {...props}
      size="md"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className="commonModal empty-modal listing-edit-modal"
    >
      <Modal.Header>
        <Modal.Title>Edit User</Modal.Title>
        <Image
          src="/images/sidebar/icons/close-circle.svg"
          alt="close"
          width={24}
          height={24}
          onClick={props.onHide}
          style={{ cursor: "pointer" }}
        />
      </Modal.Header>
      <Modal.Body>
        <div className="profile-edit">
          <div className="card-img">
            <Image
              src="/images/user-mangement/edit-profile.svg"
              alt="close"
              width={87}
              height={87}
              onClick={props.onHide}
              style={{ cursor: "pointer" }}
            />
           
          </div>
           <span>
                 <Image
              src="/images/user-mangement/message-edit.svg"
              alt="close"
              width={20}
              height={20}
              onClick={props.onHide}
              style={{ cursor: "pointer" }}
            />
            </span>
        </div>
        <Form style={{ position: "relative" }}>
          <Form.Group>
            <Form.Label className="form-label">Name</Form.Label>

            <TextInput
              placeholder="Jonathan Wick"
              className="input-filled"
              type="email"
            />
          </Form.Group>
        </Form>
        <div className="card-block">
          <label htmlFor="">Select Access Level</label>
          <div className="card-column">
            <div className={`card-column-details column-left ${activeCard === "admin" ? "active" : ""}`} onClick={() => setActiveCard("admin")}>
              <div className="card-top">
                <div className="card-img">
                  <Image
                    src="/images/user-mangement/admin-icon.svg"
                    alt="right arrow"
                    width={28}
                    height={28}
                    className="light"
                  />
                  <Image
                    src="/images/user-mangement/admin-icon-active.svg"
                    alt="right arrow"
                    width={28}
                    height={28}
                    className="dark"
                  />
                </div>
                <div className="card-content">
                  <h5>Admin Level</h5>
                </div>
              </div>
              <p>Uninterrupted access to Engage Beast platform.</p>
            </div>

            {/* Collaborator Card */}
            <div className={`card-column-details  ${activeCard === "collaborator" ? "active" : ""}`} onClick={() => setActiveCard("collaborator")}>
              <div className="card-top">
                <div className="card-img">
                  <Image
                    src="/images/user-mangement/Collaborator-icon.svg"
                    alt="right arrow"
                    width={28}
                    height={28}
                    className="light"
                  />
                  <Image
                    src="/images/user-mangement/Collaborator-icon-active.svg"
                    alt="right arrow"
                    width={28}
                    height={28}
                    className="dark"
                  />
                </div>
                <div className="card-content">
                  <h5>Collaborator</h5>
                </div>
              </div>
              <p>Can’t create or delete Social Profile or Other User Profiles</p>
            </div>

          </div>
        </div>

      </Modal.Body>
      <Modal.Footer>
        <Button
          className="btn btn-cancel modal-btn btn btn-primary"
        >
          Cancel
        </Button>
        <Button

          className="btn btn-theme modal-btn btn btn-primary"
        >
          Save Changes
          <Image
            src="/images/sidebar/arrow-right-btn.svg"
            alt="right arrow"
            width={20}
            height={20}
          />
         
          

        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default function Empty() {
  const [modalShow, setModalShow] = useState(false);
    const [offset, setOffset] = useState(0);
  const limit = 10;
  const [totalCount, setTotalCount] = useState(0);

  return (
    <>
      <section className={dashboardStyle.dashboardSection}>
        <div className={dashboardStyle.dashboardHeader}>
          <Container fluid>
            <div className={dashboardStyle.dashboardHeaderGroup}>
              <h2>User Management</h2>
            </div>
          </Container>
        </div>

        <div className={`${dashboardStyle.dashboardContent} p-0`}>
          <Container fluid className={`${dashboardStyle.dbContainer} px-0 h-auto`}>
           
               <div className= "customDbTabs">
              <Tabs
                defaultActiveKey="Collaborators"
                id="uncontrolled-tab-example"
                className="tabList"
              >
                <Tab
                  eventKey="Collaborators"
                  title="All Users"
                  className={`tabContent }`}
                >
                   <div className={`${dblistingStyle['listing-section']} user-listing-section`}>
                      <div className={dblistingStyle['listing-top-card']}>
                        <div className={dblistingStyle['card-left']}>
                          <div className={dblistingStyle['card-img']}>
                            <Image
                              src="/images/user-mangement/empty-img.svg"
                              alt="right arrow"
                              width={203}
                              height={118}
                            />
                          </div>
                          <div className={dblistingStyle['card-content']}>
                            <h3>Let’s bring your Team together</h3>
                            <p>Invite colleagues and manage their roles and permissions.</p>
                          </div>
                        </div>
                        <div className={dblistingStyle['card-right']}>

                          <Button className={`${dblistingStyle['invite-btn']} btn btn-theme modal-btn btn btn-primary`}>
                            Invite Users
                            <Image
                              src="/images/sidebar/arrow-right-btn.svg"
                              alt="right arrow"
                              width={20}
                              height={20}
                            />
                          </Button>
                        </div>
                      </div>
                      <div className="user-card-details">

                        {/* admin card start */}
                        <div className="card admin-active active">
                          <div className="card-top">
                            <div className="card-img">
                              <Image
                                src="/images/user-mangement/admin-img1.svg"
                                alt="admin-img"
                                width={54}
                                height={54}
                              />
                            </div>
                            <div className="dropdown-right">
                              <Dropdown>
                                <Dropdown.Toggle>
                                  <Image
                                    src="/images/user-mangement/dropdown-icon.svg"
                                    alt="admin-img"
                                    width={24}
                                    height={24}
                                    className="light"
                                  />
                                  <Image
                                    src="/images/user-mangement/red-dropdown-icon.svg"
                                    alt="admin-img"
                                    width={24}
                                    height={24}
                                    className="dark"
                                  />
                                </Dropdown.Toggle>

                                <Dropdown.Menu className="customMenu">
                                  <Dropdown.Item href="#/action-1" onClick={() => setModalShow(true)}>Edit</Dropdown.Item>
                                  <Dropdown.Item href="#/action-2">Delete</Dropdown.Item>
                                </Dropdown.Menu>
                              </Dropdown>
                            </div>
                          </div>
                          <div className="card-middle">
                            <h3>Arlene McCoy</h3>
                            <div className="chip">
                              <Image
                                src="/images/user-mangement/card-star.svg"
                                alt="card-star"
                                width={12}
                                height={12}
                              />
                              <span>Admin</span>
                            </div>
                            <Link href="#" className="email-text">jackson.graham@example.com</Link>
                          </div>
                          <div className="card-btm">
                            <div className="card-left">
                              <span>Status</span>
                            </div>
                            <div className="card-right">
                              <Form>
                                <Form.Check
                                  type="switch"
                                  id="custom-switch"
                                  label="Active"
                                />

                              </Form>
                            </div>
                          </div>
                        </div>
                        {/* admin card end */}

                        {/* active card start */}
                        <div className="card active">
                          <div className="card-top">
                            <div className="card-img">
                              <Image
                                src="/images/user-mangement/card-img2.svg"
                                alt="admin-img"
                                width={54}
                                height={54}
                              />
                            </div>
                            <div className="dropdown-right">
                              <Dropdown>
                                <Dropdown.Toggle>
                                  <Image
                                    src="/images/user-mangement/dropdown-icon.svg"
                                    alt="admin-img"
                                    width={24}
                                    height={24}
                                    className="light"
                                  />
                                    <Image
                                    src="/images/user-mangement/red-dropdown-icon.svg"
                                    alt="admin-img"
                                    width={24}
                                    height={24}
                                    className="dark"
                                  />

                                </Dropdown.Toggle >

                                <Dropdown.Menu className="customMenu">
                                  <Dropdown.Item href="#/action-1" onClick={() => setModalShow(true)}>Edit</Dropdown.Item>
                                  <Dropdown.Item href="#/action-2">Delete</Dropdown.Item>
                                </Dropdown.Menu>
                              </Dropdown>
                            </div>
                          </div>
                          <div className="card-middle">
                            <h3>Eleanor Pena</h3>
                            <div className="chip">
                              <Image
                                src="/images/user-mangement/card-red-icon.svg"
                                alt="card-star"
                                width={16}
                                height={16}
                              />
                              <span>Collaborator</span>
                            </div>
                            <Link href="#" className="email-text">sara.cruz@example.com</Link>
                          </div>
                          <div className="card-btm">
                            <div className="card-left">
                              <span>Status</span>
                            </div>
                            <div className="card-right">
                              <Form>
                                <Form.Check
                                  type="switch"
                                  id="custom-switch"
                                  label="Active"
                                />

                              </Form>
                            </div>
                          </div>
                        </div>
                        {/* active card end */}

                        {/* inactive card start */}
                        <div className="card">
                          <div className="card-top">
                            <div className="card-img">
                              <Image
                                src="/images/user-mangement/card-img2.svg"
                                alt="admin-img"
                                width={54}
                                height={54}
                              />
                            </div>
                            <div className="dropdown-right">
                              <Dropdown >
                                <Dropdown.Toggle>
                                  <Image
                                    src="/images/user-mangement/dropdown-icon.svg"
                                    alt="admin-img"
                                    width={24}
                                    height={24}
                                    className="light"
                                  />
                                      <Image
                                    src="/images/user-mangement/red-dropdown-icon.svg"
                                    alt="admin-img"
                                    width={24}
                                    height={24}
                                    className="dark"
                                  />
                                </Dropdown.Toggle>

                                <Dropdown.Menu className="customMenu">
                                  <Dropdown.Item href="#/action-1" onClick={() => setModalShow(true)}>Edit</Dropdown.Item>
                                  <Dropdown.Item href="#/action-2">Delete</Dropdown.Item>
                                </Dropdown.Menu>
                              </Dropdown>
                            </div>
                          </div>
                          <div className="card-middle">
                            <h3>Eleanor Pena</h3>
                            <div className="chip">
                              <Image
                                src="/images/user-mangement/card-red-icon.svg"
                                alt="card-star"
                                width={16}
                                height={16}
                              />
                              <span>Collaborator</span>
                            </div>
                            <Link href="#" className="email-text">sara.cruz@example.com</Link>
                          </div>
                          <div className="card-btm">
                            <div className="card-left">
                              <span>Status</span>
                            </div>
                            <div className="card-right">
                              <Form>
                                <Form.Check
                                  type="switch"
                                  id="custom-switch"
                                  label="Active"
                                />

                              </Form>
                            </div>
                          </div>
                        </div>                     
                        {/* inactive card end */} 
                      </div>
                    </div>
                  
                </Tab>
                <Tab
                  eventKey="Connected Channels"
                  title="Invited Users"
                  className={`tabContent`}
                >
                   <div className={`${dblistingStyle['listing-section']} user-listing-section invited-card`}>                    
                      <div className="user-card-details">                      
                        <div className="card active">
                          <div className="card-top">
                            <div className="card-img">
                              <Image
                                src="/images/user-mangement/card-img2.svg"
                                alt="admin-img"
                                width={54}
                                height={54}
                              />
                            </div>
                          <div className="delete-icon">
                            <Link href={"#"} >
                            <Image
                                src="/images/user-mangement/trush-square.svg"
                                alt="card-star"
                                width={24}
                                height={24}
                              />
                            </Link>
                             
                          </div>
                          </div>
                          <div className="card-middle">
                            <h3>Eleanor Pena</h3>
                            <div className="chip">
                              <Image
                                src="/images/user-mangement/card-red-icon.svg"
                                alt="card-star"
                                width={16}
                                height={16}
                              />
                              <span>Collaborator</span>
                            </div>
                            <Link href="#" className="email-text">sara.cruz@example.com</Link>
                          </div>
                         <div className="card-btm">
                            <div className="card-left">
                              <span>Invited On : 15-06-2025</span>
                            </div>
                            <div className="card-right">
                              <Link href={"#"} >Resend</Link>
                            </div>
                          </div>
                        </div>
                       
                      </div>
                     </div>
                </Tab>
              </Tabs>
            </div>                      
          </Container>

          {/* pagination start */}
          <PaginationItem
            offset={offset}
            limit={limit}
            total={totalCount}
            setOffset={setOffset}
          />
          {/* pagination start */}
           
                 
        </div>
      </section>
      <MyVerticallyCenteredModal
        show={modalShow}
        onHide={() => setModalShow(false)}
      />
    </>
  );
}
