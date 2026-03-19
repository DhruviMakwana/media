"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button, Col, Container, Form, Row } from "react-bootstrap";
import dashboardStyle from "../../styles/account.module.scss";
import myProfileStyle from "../../styles/dbProfile.module.scss";
import { TextInput } from "../ui/form/text-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { profileSchema } from "@/lib/validators/account.validator";
import { getUserProfile, updateUserProfile } from "@/services/accountService";
import { enqueueSnackbar } from "notistack";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { IProfileForm, IUserProfile } from "@/types/account.types";
import { setUser, updateUser } from "@/store/slices/accountSlice";
import Loader from "../ui/loader/loader";

export default function Profile() {
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<IProfileForm>({
    defaultValues: {
      first_name: "",
      last_name: "",
    },
    resolver: zodResolver(profileSchema),
  });
  const dispatch = useAppDispatch();
  const user: IUserProfile = useAppSelector((state) => state.account);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    getUserDetail()
      .then((d) => {
        dispatch(setUser(d));
      })
      .catch((e) => console.log(e))
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch]);

  useEffect(() => {
    if (user?.first_name || user?.last_name) {
      reset({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        email: user.email || "",
      });
    }
  }, [user, reset]);

  const getUserDetail = async () => {
    return await getUserProfile();
  };

  const onSubmit = async (data: IProfileForm) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("first_name", data.first_name);
      formData.append("last_name", data.last_name);

      if (selectedImage) {
        formData.append("profile_image", selectedImage);
      }

      // Dispatch update API call here with formData
      const response = await updateUserProfile(formData);
      if (response) {
        enqueueSnackbar("Profile updated successfully", { variant: "success" });
        await dispatch(updateUser(response));
        setPreviewUrl(null);
        setSelectedImage(null);
      }
    } catch (error: any) {
      enqueueSnackbar(error.message, { variant: "error" });
    } finally {
      setLoading(false);
    }
  };

const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file) {
    console.log(file.size);
     const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/jpg',
  ];
    const maxSizeInMB = 5;
    const maxSizeInBytes = maxSizeInMB * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
     enqueueSnackbar("Only JPG, PNG, WEBP and JPEG images are allowed.", {
      variant: "error"
    });
      return;
    }

    if (file.size > maxSizeInBytes) {
      enqueueSnackbar("Image size should not exceed 5MB.", { variant: "error" });
      return;
    }

    setSelectedImage(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
  }
};

  const handleCancel = () => {
    reset({
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      email: user.email || "",
    });
    setSelectedImage(null);
    setPreviewUrl(null);
  };

  return (
    <>
      {loading && <Loader />}
      <section className={dashboardStyle.dashboardSection}>
        <div className={dashboardStyle.dashboardHeader}>
          <Container fluid>
            <div className={dashboardStyle.dashboardHeaderGroup}>
              <h2>My Profile</h2>
            </div>
          </Container>
        </div>

        <div className={dashboardStyle.dashboardContent}>
          <Container fluid className={dashboardStyle.dbContainer}>
            <div className={myProfileStyle.myProfile}>
              <Form
                className={myProfileStyle.myProfileForm}
                onSubmit={handleSubmit(onSubmit)}
              >
                <div className={myProfileStyle.myProfileMain}>
                  <div className={myProfileStyle.myProfileImg}>
                    <Image
                      src={
                        previewUrl ||
                        user?.profile_image ||
                        "/images/sidebar/avatar2.png"
                      }
                      alt="profile"
                      width={136}
                      height={136}
                      className={myProfileStyle.profileImg}
                    />
                    <label
                      htmlFor="UploadFile"
                      className={myProfileStyle.profileUpload}
                    >
                      <Image
                        src="/images/sidebar/edit.svg"
                        alt="edit"
                        width={30}
                        height={30}
                        className={myProfileStyle.editIcon}
                      />
                      <input
                        type="file"
                        id="UploadFile"
                        hidden
                        accept="image/*"
                        onChange={handleImageChange}
                      />
                    </label>
                  </div>

                  <Row className="g-xl-5 g-lg-5 g-md-4 g-sm-3 g-3">
                    <Col lg={6} md={6} sm={12}>
                      <TextInput
                        label="First Name"
                        type="text"
                        placeholder="Enter First name here"
                        className="input-filled form-control-sm"
                        register={register("first_name")}
                        error={errors.first_name}
                      />
                    </Col>
                    <Col lg={6} md={6} sm={12}>
                      <TextInput
                        label="Last Name"
                        type="text"
                        placeholder="Enter your last name"
                        className="input-filled form-control-sm"
                        register={register("last_name")}
                        error={errors.last_name}
                      />
                    </Col>
                    <Col lg={6} md={6} sm={12}>
                      <TextInput
                        label="Email Address"
                        type="email"
                        placeholder="Enter Email address"
                        className="input-filled form-control-sm"
                        register={register("email")}
                        disabled={true}
                      />
                    </Col>
                  </Row>
                </div>
                <div className={myProfileStyle.dashboardFooter}>
                  <div className={myProfileStyle.btnGroup}>
                    <Button
                      variant="primary"
                      className="btn btn-cancel"
                      onClick={handleCancel}
                      disabled={!isDirty && !selectedImage}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="btn btn-theme"
                    >
                      Save Changes
                      <Image
                        src="/images/sidebar/arrow-right-btn.svg"
                        alt="right arrow"
                        width={20}
                        height={20}
                      />
                    </Button>
                  </div>
                </div>
              </Form>
            </div>
          </Container>
        </div>
      </section>
    </>
  );
}
