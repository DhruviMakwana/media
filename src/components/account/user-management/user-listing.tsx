"use client";
import React, { useCallback, useEffect, useState } from "react";
import { Button, Container, Dropdown, Form } from "react-bootstrap";
import dashboardStyle from "@/styles/account.module.scss";
import dblistingStyle from "@/styles/dblisting.module.scss";
import Image from "next/image";
import Link from "next/link";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import PaginationItem from "../pagination/pagination";
import { USER_ROLE_TYPES } from "@/constants/users";
import UserEmpty from "./user-empty";
import {
  deleteConnectedUserById,
  deleteInvitedUserById,
  getConnectedUsersList,
  getInvitedUsersList,
  resendInvitationUserById,
  updateConnectedUserById,
} from "@/services/userManagementService";
import { enqueueSnackbar } from "notistack";
import { IInviteUser, IUser } from "@/types/user-management.types";
import moment from "moment";
import Loader from "@/components/ui/loader/loader";
import CommonModal from "@/components/modal/CommonModal";
import { EditUserModal } from "./edit-user-modal";



export default function UserListing({
  setInviteModalShow,
}: {
  setInviteModalShow: any;
}) {
  return (
    <>
      <div className={`${dashboardStyle.dashboardContent} p-0`}>
        <Container
          fluid
          className={`${dashboardStyle.dbContainer} px-0 h-auto`}
        >
          <div className="customDbTabs">
            <Tabs
              defaultActiveKey="Collaborators"
              id="uncontrolled-tab-example"
              className="tabList"
            >
              <Tab
                eventKey="Collaborators"
                title="All Users"
                className={`tabContent }`}
                mountOnEnter
                unmountOnExit
              >
                <div className="tabContentChild">
                  <ConnectedUsersTable
                    setInviteModalShow={setInviteModalShow}
                  />
                </div>
              </Tab>
              <Tab
                eventKey="Connected Channels"
                title="Invited Users"
                className={`tabContent`}
                mountOnEnter
                unmountOnExit
              >
                <div className="tabContentChild">
                  <UserInvitationTable
                    setInviteModalShow={setInviteModalShow}
                  />
                </div>
              </Tab>
            </Tabs>
          </div>
        </Container>
      </div>
    </>
  );
}

export function ConnectedUsersTable({
  setInviteModalShow,
}: {
  setInviteModalShow: any;
}) {
  const [loading, setLoading] = useState<boolean>(false);
  const [users, setUsers] = useState<IUser[]>([]);
  const [deleteUser, setDeleteUser] = useState<IUser | null>(null);
  const [editUser, setEditUser] = useState<IUser | null>(null);
  const [changeStatus, setChangeStatus] = useState<IUser | null>(null);

  const [paginationData, setPaginationData] = useState({
    offset: 0,
    limit: 10,
  });
  const [count, setCount] = useState(0);

  const getConnectedUsers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getConnectedUsersList({
        limit: paginationData.limit,
        offset: paginationData.offset,
      });
      const results = data?.results || [];
      setUsers(results);
      setCount(data?.count);
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  }, [paginationData]);

  const deleteConnectedUser = async () => {
    if (!deleteUser) return;
    try {
      setDeleteUser(null);
      setLoading(true);
      await deleteConnectedUserById(deleteUser?.token);
      enqueueSnackbar("User deleted successfully", {
        variant: "success",
      });
      await getConnectedUsers();
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const userChangeStatus = async () => {
    if (!changeStatus) return;
    try {
      setChangeStatus(null);
      setLoading(true);
      const status = !(changeStatus?.isActive || true);
      await updateConnectedUserById(changeStatus?.token, {
        status: status ? 1 : 0
      });
      enqueueSnackbar("Status changed successfully", {
        variant: "success",
      });
      await getConnectedUsers();
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    getConnectedUsers();
  }, [getConnectedUsers]);

  return (
    <>
      {loading && <Loader />}
      {count > 0 ? (
        <>
          <div
            className={`${dblistingStyle["listing-section"]} user-listing-section`}
          >
            <div className={dblistingStyle["listing-top-card"]}>
              <div className={dblistingStyle["card-left"]}>
                <div className={dblistingStyle["card-img"]}>
                  <Image
                    src="/images/user-mangement/empty-img.svg"
                    alt="right arrow"
                    width={203}
                    height={118}
                  />
                </div>
                <div className={dblistingStyle["card-content"]}>
                  <h3>Let’s bring your Team together</h3>
                  <p>
                    Invite colleagues and manage their roles and permissions.
                  </p>
                </div>
              </div>
              <div className={dblistingStyle["card-right"]}>
                <Button
                  className={`${dblistingStyle["invite-btn"]} btn btn-theme modal-btn btn btn-primary`}
                  onClick={() => {
                    setInviteModalShow(true);
                  }}
                >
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
              {users?.map((user, index) => (
                <UserProfileCard
                  key={index}
                  user={user}
                  onEdit={() => setEditUser(user)}
                  onDelete={() => setDeleteUser(user)}
                  onToggleStatus={() => setChangeStatus(user)}
                />
              ))}
            </div>
          </div>
          <PaginationItem
            offset={paginationData.offset}
            limit={paginationData.limit}
            total={count}
            setOffset={(off: number) => {
              setPaginationData({
                ...paginationData,
                offset: off,
              });
            }}
          />
        </>
      ) : (
        <UserEmpty setInviteModalShow={setInviteModalShow} />
      )}
      <EditUserModal user={editUser} show={editUser} onHide={() => setEditUser(null)} getConnectedUsers={getConnectedUsers} />
      <CommonModal
        show={deleteUser}
        title="Delete User"
        confirmButtonText="Delete"
        description="Are you sure you want to delete the user?"
        handleClose={() => setDeleteUser(null)}
        handleConfirm={deleteConnectedUser}
      />
      <CommonModal
        show={changeStatus}
        title="Change Status"
        confirmButtonText="Confirm"
        description="Are you sure you want to change the status?"
        handleClose={() => setChangeStatus(null)}
        handleConfirm={userChangeStatus}
      />
    </>
  );
}

export function UserInvitationTable({
  setInviteModalShow,
}: {
  setInviteModalShow: any;
}) {
  const [loading, setLoading] = useState<boolean>(false);
  const [invitedUsers, setInvitedUsers] = useState<IInviteUser[]>([]);
  const [deleteInvitation, setDeleteInvitation] = useState<string | null>(null);
  const [resendInvitation, setResendInvitation] = useState<string | null | undefined>(null);

  const [paginationData, setPaginationData] = useState({
    offset: 0,
    limit: 10,
  });
  const [count, setCount] = useState(0);

  const getInvitedUsers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getInvitedUsersList({
        limit: paginationData.limit,
        offset: paginationData.offset,
      });
      const results = data?.results || [];
      setInvitedUsers(results);
      setCount(data?.count);
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  }, [paginationData]);

  const deleteInvitedUser = async (token: string | null) => {
    if (!token) return;
    try {
      setDeleteInvitation(null);
      setLoading(true);
      await deleteInvitedUserById(token);
      enqueueSnackbar("Invitation deleted successfully", {
        variant: "success",
      });
      await getInvitedUsers();
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const resendInvitedUser = async (email: string | null | undefined) => {
    if (!email) return;
    try {
      setResendInvitation(null);
      setLoading(true);
      await resendInvitationUserById({
        invited_emails: email,
      });
      enqueueSnackbar("Invitation sent successfully", {
        variant: "success",
      });
      await getInvitedUsers();
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    getInvitedUsers();
  }, [getInvitedUsers]);

  return (
    <>
      {loading && <Loader />}
      {count > 0 ? (
        <>
          <div
            className={`${dblistingStyle["listing-section"]} user-listing-section invited-card`}
          >
            <div className="user-card-details">
              {invitedUsers?.map((user, index) => (
                <UserInviteCard
                  key={index}
                  user={user}
                  onDelete={setDeleteInvitation}
                  onResend={setResendInvitation}
                />
              ))}
            </div>
          </div>
          <PaginationItem
            offset={paginationData.offset}
            limit={paginationData.limit}
            total={count}
            setOffset={(off: number) => {
              setPaginationData({
                ...paginationData,
                offset: off,
              });
            }}
          />
        </>
      ) : (
        <UserEmpty setInviteModalShow={setInviteModalShow} />
      )}
      <CommonModal
        show={deleteInvitation}
        title="Delete Invitation"
        confirmButtonText="Delete"
        description="Are you sure you want to delete the invitation?"
        handleClose={() => setDeleteInvitation(null)}
        handleConfirm={() => {
          deleteInvitedUser(deleteInvitation);
        }}
      />
      <CommonModal
        show={resendInvitation}
        title="Resend Invitation"
        confirmButtonText="Confirm"
        description="Are you sure you want to resend the invitation?"
        handleClose={() => setResendInvitation(null)}
        handleConfirm={() => {
          resendInvitedUser(resendInvitation);
        }}
      />
    </>
  );
}

interface UserProfileCardProps {
  user: IUser;
  onEdit: () => void;
  onDelete: () => void;
  onToggleStatus: (newStatus: boolean) => void;
}

const roleChipIcons = {
  [USER_ROLE_TYPES.ADMIN]: "/images/user-mangement/card-star.svg",
  [USER_ROLE_TYPES.COLLABORATOR]: "/images/user-mangement/card-red-icon.svg",
};

export function UserProfileCard({
  user,
  onEdit,
  onDelete,
  onToggleStatus,
}: UserProfileCardProps) {
  const { id, name, email, profileImage = null, role, isActive } = user;

  const [imgSrc, setImgSrc] = useState(profileImage || `/images/sidebar/avatar2.png`);

  return (
    <div
      className={`card ${
        role == USER_ROLE_TYPES.ADMIN && isActive ? "admin-active" : ""
      } ${isActive ? "active" : ""}`}
    >
      <div className="card-top">
        <div className="card-img">
          <Image
            src={imgSrc}
            alt={`${name}-img`}
            width={54}
            height={54}
            onError={() => setImgSrc(`/images/sidebar/avatar2.png`)}
          />
        </div>
        <div className="dropdown-right">
          <Dropdown>
            <Dropdown.Toggle>
              <Image
                src="/images/user-mangement/dropdown-icon.svg"
                alt="dropdown"
                width={24}
                height={24}
                className="light"
              />
              <Image
                src="/images/user-mangement/red-dropdown-icon.svg"
                alt="dropdown"
                width={24}
                height={24}
                className="dark"
              />
            </Dropdown.Toggle>

            <Dropdown.Menu className="customMenu">
              <Dropdown.Item onClick={onEdit}>Edit</Dropdown.Item>
              <Dropdown.Item onClick={onDelete}>Delete</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>

      <div className="card-middle">
        <h3>{name}</h3>
        <div className="chip">
          <Image
            src={roleChipIcons[role]}
            alt={`${role}-icon`}
            width={16}
            height={16}
          />
          <span>{role?.charAt(0)?.toUpperCase() + role?.slice(1)}</span>
        </div>
        <Link href="#" className="email-text">
          {email}
        </Link>
      </div>

      <div className="card-btm">
        <div className="card-left">
          <span>Status</span>
        </div>
        <div className="card-right">
          <Form>
            <Form.Check
              type="switch"
              id={`status-switch-${email}`}
              label="Active"
              checked={isActive}
              onChange={(e) => onToggleStatus(e.target.checked)}
            />
          </Form>
        </div>
      </div>
    </div>
  );
}

interface IUserInviteCardProps {
  user: IInviteUser;
  onDelete?: (token: string | null) => void;
  onResend?: (token: string | null) => void;
}

export function UserInviteCard({
  user,
  onDelete,
  onResend,
}: IUserInviteCardProps) {
  const {
    token = null,
    name = "",
    invited_email: email,
    role_on_join: role,
    profileImage,
    created = null,
  } = user;

  return (
    <div
      className={`card active ${
        role == USER_ROLE_TYPES.ADMIN ? "admin-active" : ""
      }`}
    >
      {/* Top Section */}
      <div className="card-top">
        <div className="card-img">
          <Image
            src={profileImage || `/images/sidebar/avatar2.png`}
            alt={`${name}-img`}
            width={54}
            height={54}
          />
        </div>
        <div className="delete-icon">
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onDelete?.(token);
            }}
          >
            <Image
              src="/images/user-mangement/trush-square.svg"
              alt="delete"
              width={24}
              height={24}
            />
          </Link>
        </div>
      </div>

      {/* Middle Section */}
      <div className="card-middle">
        <h3>{name}</h3>
        <div className="chip">
          <Image
            src={
              role
                ? roleChipIcons[role]
                : "/images/user-mangement/card-star.svg"
            }
            alt="role-icon"
            width={16}
            height={16}
          />
          <span>{role?.charAt(0).toUpperCase() + role.slice(1)}</span>
        </div>
        <Link href={`mailto:${email}`} className="email-text">
          {email}
        </Link>
      </div>

      {/* Bottom Section */}
      <div className="card-btm">
        <div className="card-left">
          <span>Invited On : {moment(created).format("DD-MM-YY")}</span>
        </div>
        <div className="card-right">
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onResend?.(email);
            }}
          >
            Resend
          </Link>
        </div>
      </div>
    </div>
  );
}
