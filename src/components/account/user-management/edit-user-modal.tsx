"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Button, Form, Modal } from "react-bootstrap";
import { TextInput } from "@/components/ui/form/text-input";
import { USER_ROLE_TYPES } from "@/constants/users";
import { IEditUserForm, IUser } from "@/types/user-management.types";
import { RoleCard } from "./invite-user-modal";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { editUserValidationSchema } from "@/lib/validators/account.validator";
import { enqueueSnackbar } from "notistack";
import { updateConnectedUserById } from "@/services/userManagementService";
import ModalLoader from "@/components/ui/loader/modalLoader";

interface EditUserModalProps {
  show: boolean;
  onHide: () => void;
  user: IUser;
  getConnectedUsers: () => void
}

export function EditUserModal({ show, onHide, user, getConnectedUsers }: EditUserModalProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [activeCard, setActiveCard] = useState(USER_ROLE_TYPES.ADMIN);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<IEditUserForm>({
    resolver: zodResolver(editUserValidationSchema),
    defaultValues: {
      name: "",
      role_to_join: USER_ROLE_TYPES.ADMIN,
    },
  });

  const onSubmit = async (data: IEditUserForm) => {
    try {
      setLoading(true);
      await updateConnectedUserById(user?.token, {
        role_on_join: data?.role_to_join
      });
      enqueueSnackbar("User updated successfully", { variant: "success" });
      reset({
        name: "",
        role_to_join: USER_ROLE_TYPES.ADMIN,
      });
      getConnectedUsers();
    } catch (error) {
      enqueueSnackbar(error?.message, { variant: "error" });
    } finally {
      setLoading(false);
      onHide();
    }
  };

  const handleRoleChange = (role: string) => {
    setActiveCard(role);
    setValue("role_to_join", role);
  };

  useEffect(() => {
    if (!user) return;
    reset({
      name: user.name,
      role_to_join: user.role,
    });
    setActiveCard(user.role);
  }, [user, reset]);

  if (!user) return;

  return (
    <>
      <Modal
        show={show}
        onHide={onHide}
        size="md"
        aria-labelledby="contained-modal-title-vcenter"
        centered
        className="commonModal empty-modal listing-edit-modal"
      >
        {loading && <ModalLoader />}

        <Form onSubmit={handleSubmit(onSubmit)}>
          <Modal.Header>
            <Modal.Title>Edit User</Modal.Title>
            <Image
              src="/images/sidebar/icons/close-circle.svg"
              alt="close"
              width={24}
              height={24}
              onClick={onHide}
              style={{ cursor: "pointer" }}
            />
          </Modal.Header>
          <Modal.Body>
            <div className="profile-edit">
              <div className="card-img">
                <Image
                  src={
                    user?.profileImage ||
                    "/images/sidebar/avatar2.png"
                  }
                  alt="close"
                  width={87}
                  height={87}
                  style={{ cursor: "pointer" }}
                />
              </div>
            </div>
            <Form.Group>
              <Form.Label className="form-label">Name</Form.Label>

              <TextInput
                placeholder="Enter User Name"
                className="input-filled"
                type="text"
                register={register("name")}
                error={errors.name}
                disabled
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
              onClick={onHide}
            >
              Cancel
            </Button>
            <Button
              type="submit"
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
        </Form>
      </Modal>
    </>
  );
}
