"use client";
import React, { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { TextInput } from "@/components/ui/form/text-input";
import Image from "next/image";
import { USER_ROLE_TYPES } from "@/constants/users";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inviteUserValidationSchema } from "@/lib/validators/account.validator";
import { IInviteUserForm } from "@/types/user-management.types";
import { enqueueSnackbar } from "notistack";
import { addNewInvitations } from "@/services/userManagementService";
import Loader from "@/components/ui/loader/loader";

interface IInviteUserModal {
  show: boolean;
  onHide: () => void;
}

export default function InviteUserModal(props: IInviteUserModal) {
  const [loading, setLoading] = useState<boolean>(false);
  const [activeCard, setActiveCard] = useState("admin");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<IInviteUserForm>({
    resolver: zodResolver(inviteUserValidationSchema),
    defaultValues: {
      invited_emails: "",
      role_to_join: USER_ROLE_TYPES.ADMIN,
    },
  });

  const onSubmit = async (data: IInviteUserForm) => {
    try {
      props.onHide();
      setLoading(true);
      console.log("🚀 ~ onSubmit ~ data:", data);
      const emailList = data.invited_emails
        .split(",")
        .map((email: string) => email.trim());
      console.log("Inviting:", emailList, "with role:", data.role_to_join);
      await addNewInvitations({
        invited_emails: emailList?.join(","),
        role_on_join: data?.role_to_join,
      });
      enqueueSnackbar("Invitations sent successfully", { variant: "success" });
      reset({
        invited_emails: "",
        role_to_join: USER_ROLE_TYPES.ADMIN,
      });
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = (role: string) => {
    setActiveCard(role);
    setValue("role_to_join", role);
  };

  return (
    <>
      {loading && <Loader />}
      <Modal
        {...props}
        size="md"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        className="commonModal empty-modal"
      >
        <Form
          onSubmit={handleSubmit(onSubmit)}
          style={{ position: "relative" }}
        >
          <Modal.Header>
            <Modal.Title>Invite New User</Modal.Title>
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
            <Form.Group>
              <Form.Label className="form-label">Email Addresses</Form.Label>
              <small>
                (You can add multiple email addresses separated by comma.)
              </small>
              <TextInput
                placeholder="jonathanwick@gmail.com"
                className="input-filled"
                type="text"
                register={register("invited_emails")}
                error={errors.invited_emails}
              />
            </Form.Group>
            <div className="card-block">
              <label htmlFor="">Select Access Level</label>
              <div className="card-column">
                <RoleCard
                  type={USER_ROLE_TYPES.ADMIN}
                  title="Admin Level"
                  description="Uninterrupted access to Engage Beast platform."
                  icon="/images/user-mangement/admin-icon.svg"
                  activeIcon="/images/user-mangement/admin-icon-active.svg"
                  active={activeCard === USER_ROLE_TYPES.ADMIN}
                  setActiveCard={handleRoleChange}
                />
                <RoleCard
                  type={USER_ROLE_TYPES.COLLABORATOR}
                  title="Collaborator"
                  description="Can't create or delete Social Profile or Other User Profiles"
                  icon="/images/user-mangement/Collaborator-icon.svg"
                  active={activeCard === USER_ROLE_TYPES.COLLABORATOR}
                  activeIcon="/images/user-mangement/Collaborator-icon-active.svg"
                  setActiveCard={handleRoleChange}
                />
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              className="btn btn-cancel modal-btn btn btn-primary"
              onClick={props.onHide}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="btn btn-theme modal-btn btn btn-primary"
            >
              Send Invite
              <Image
                src="/images/sidebar/arrow-right-btn.svg"
                alt="right arrow"
                width={20}
                height={20}
              />
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}

interface RoleCardProps {
  type: string;
  title: string;
  description: string;
  icon: string;
  activeIcon: string;
  active: boolean;
  setActiveCard: (type: string) => void;
}

export function RoleCard({
  type,
  title,
  description,
  icon,
  activeIcon,
  active,
  setActiveCard,
}: RoleCardProps) {
  return (
    <div
      className={`card-column-details ${
        type == USER_ROLE_TYPES.ADMIN ? "column-left" : ""
      } ${active ? "active" : ""}`}
      onClick={() => {
        setActiveCard(type);
      }}
    >
      <div className="card-top">
        <div className="card-img">
          <Image
            src={icon}
            alt={`${title} icon`}
            width={28}
            height={28}
            className="light"
          />
          <Image
            src={activeIcon}
            alt={`${title} active icon`}
            width={28}
            height={28}
            className="dark"
          />
        </div>
        <div className="card-content">
          <h5>{title}</h5>
        </div>
      </div>
      <p>{description}</p>
    </div>
  );
}
