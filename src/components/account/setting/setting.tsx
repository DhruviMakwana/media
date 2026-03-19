// import { useState } from "react";
"use client";
import React, { useState } from 'react';
import Link from "next/link";
import dashboardStyle from "../../../styles/account.module.scss";
import dbsettingStyle from "../../../styles/dbsetting.module.scss";
import Image from 'next/image'

import { Button, Container, Form } from "react-bootstrap";
import DeleteAccountModal from '@/components/modal/deleteAccountModal';
import { deleteUser } from '@/services/authService';
import { enqueueSnackbar } from 'notistack';
import { clearCookies } from '@/lib/utils/cookies';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/constants/appRoutes';
 

export default function Setting() {
   const [isActive, setIsActive] = useState(false);
   const [showDeleteModal, setShowDeleteModal] = useState(false);
  const router = useRouter();

  const handleToggle = () => {
    setIsActive(!isActive);
  };
    const handleDeleteAccount = async () => {
      try {
       console.log("delete account")
         await deleteUser();
          enqueueSnackbar("Account deleted successfully", { variant: "success" });
          clearCookies();
          await router.push(ROUTES.AUTH.LOGIN);
      } catch (error: any) {
        enqueueSnackbar(error.message, { variant: "error" });
      }
    };
  return (
    <>
      <section className={dashboardStyle.dashboardSection}>
        <div className={dashboardStyle.dashboardHeader}>
          <Container fluid>
            <div className={dashboardStyle.dashboardHeaderGroup}>
              <h2>Settings</h2>
            </div>
          </Container>
        </div>
        <div className={`${dashboardStyle.dashboardContent} p-0`}>
          <Container fluid className={`${dashboardStyle.dbContainer} px-0`}>

            <div className={dbsettingStyle['setting-module']}>
              <div className={dbsettingStyle['setting-details']}>
                <ul>
                  <li>
                    <div className={dbsettingStyle['setting-card']}>
                      <div className={dbsettingStyle['setting-card-left']}>
                        <h3>Email Notifications</h3>
                        <p>Receive important updates and announcements via email.</p>
                      </div>
                      <div className={`${dbsettingStyle['setting-card-right']} setting-swtich`}>
                         <Form>
                              <div className="d-flex align-items-center" 
                              
                              >
                                  <label
                                    htmlFor="custom-switch"
                                    className="ms-2 mb-0 "
                                    style={{ color: isActive ? "#1E1E1E" : "#9A9A9A" }} 
                                  >      
        
                                  {isActive ? 'Active' : 'Inactive'}
                                </label>
                                <Form.Check
                                  type="switch"
                                  id="custom-switch"
                                  checked={isActive}
                                  onChange={handleToggle}
                                  label="" 
                                />                               
                              </div>
                            </Form>
                      </div>
                    </div>
                  </li>
                  {/* <li>
                    <div className={dbsettingStyle['setting-card']}>
                      <div className={dbsettingStyle['setting-card-left']}>
                        <h3>Push Notifications</h3>
                        <p>Receive important updates and announcements via Push Notifiications.</p>
                      </div>
                      <div className={`${dbsettingStyle['setting-card-right']} setting-swtich`}>
                         <div className="d-flex align-items-center">
                         <label
                                    htmlFor="custom-switch"
                                    className="ms-2 mb-0 "
                                    style={{ color: isActive ? "#1E1E1E" : "#9A9A9A" }} 
                                  >      
        
                                  {isActive ? 'Active' : 'Inactive'}
                                </label>
                                <Form.Check
                                  type="switch"
                                  id="custom-switch2"
                                  checked={isActive}
                                  onChange={handleToggle}
                                  label="" 
                                />                               
                              </div>
                      </div>
                    </div>
                  </li> */}
                </ul>
              </div>
              <div className={dbsettingStyle['setting-btm']}>
                <div className={dbsettingStyle['setting-btm-card']}>
                  <div className={dbsettingStyle['card-left']}>
                    <div className={dbsettingStyle['card-img']}>
                      <Image
                        src="/images/settings/setting-profile-delete.svg"
                        width={26}
                        height={26}
                        alt="Picture of the author"
                      />
                    </div>
                    <div className={dbsettingStyle['card-text']}>
                      <h3>Want to Delete Your Account?</h3>
                      <p>Deleting your account is permanent and cannot be undone.
                        All your data, preferences, and saved content will be permanently removed.</p>
                    </div>
                  </div>
                  <div className={dbsettingStyle['card-right']}>
                    <Button
                      href="#"
                      className={`${dbsettingStyle.btnStart}  btn-cancel btn btn-primary`}
                      onClick={() => setShowDeleteModal(true)}
                    >
                      Delete My Account
                      <Image
                        src="/images/settings/arrow-right.svg"
                        width={20}
                        height={20}
                        alt="arrow-right"
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <DeleteAccountModal
                    show={showDeleteModal}
                    handleClose={() => setShowDeleteModal(false)}
                    handleDeleteAccount={handleDeleteAccount}
                  />
          </Container>
        </div>


      </section>
    </>
  );
}
