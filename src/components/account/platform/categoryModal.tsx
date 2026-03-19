// components/AddCategoryModal.js
import { TextInput } from "@/components/ui/form/text-input";
import Image from "next/image";
import React, { useState } from "react";
import {
  Modal,
  Button,
  Form,
  Col,
  Row,
  Dropdown,
  OverlayTrigger,
  Tooltip,
  Badge,
  Stack,
} from "react-bootstrap";
import linkPlatformStyle from "../../../styles/dbLinkedPlatform.module.scss";

const AddCategoryModal = ({ show, handleClose }) => {
  const colorOptions = [
    { name: "color1", color: "#5C47DE" },
    { name: "color2", color: "#57C791" },
    { name: "color3", color: "#FAA945" },
    { name: "color4", color: "#FD746C" },
    { name: "color5", color: "#03A6FF" },
    { name: "color6", color: "#2C3E50" },
    { name: "color7", color: "#F472D0" },
    { name: "color8", color: "#825A2C" },
    { name: "color9", color: "#0D9494" },
    { name: "color10", color: "#FFDDAA" },
  ];

  const [selected, setSelected] = useState("1");

  const handleSelect = (e) => {
    setSelected(e);
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      className={`${linkPlatformStyle.modalCategory} commonModal`}
    >
      <Modal.Header>
        <Modal.Title>Add New Category</Modal.Title>
        <Image
          src="/images/sidebar/icons/close-circle.svg"
          alt="close"
          width={24}
          height={24}
          onClick={handleClose}
          style={{ cursor: "pointer" }}
        />
      </Modal.Header>
      <Modal.Body>
        <Row className="g-4">
          <Col xs={12} sm={12} md={12} lg={12}>
            <Form.Group>
              <TextInput
                label="Category Title"
                type="email"
                placeholder="Category Title"
                className="input-filled"
              />
            </Form.Group>
          </Col>
          <Col xs={12} sm={12} md={12} lg={12}>
            <Form.Group>
              <Form.Label className="form-label">Choose a Color</Form.Label>
              <div className={linkPlatformStyle.ChooseColor}>
                {colorOptions.map((item, index) => (
                  <label
                    key={index}
                    className={linkPlatformStyle.catColor}
                    style={{ backgroundColor: item.color }}
                  >
                    <input type="radio" name="color" value={item.name} />
                  </label>
                ))}
              </div>
            </Form.Group>
          </Col>
          <Col xs={12} sm={12} md={12} lg={12}>
            <Form.Group>
              <Form.Label className="form-label">
                Select Social Accounts
              </Form.Label>
              <Dropdown className="selectDropdown" autoClose="outside">
                <Dropdown.Toggle
                  variant="primary"
                  id="dropdown-autoclose-outside"
                >
                  3 Selected
                  <Image
                    src="/images/account/platform/arrow-down.svg"
                    alt="arrow"
                    width={24}
                    height={24}
                  />
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <div className="dropdown-item">
                    <div
                      className={`${linkPlatformStyle.linkedPlatformsMain} ${linkPlatformStyle.socialDropdown}`}
                    >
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
                            <div className={linkPlatformStyle.socialCheck}>
                              <div className="customRadio">
                                <input
                                  type="checkbox"
                                  id="html"
                                  name="check-group"
                                  defaultChecked
                                />
                                <label htmlFor="html"></label>
                              </div>
                              {/* HMdesign End */}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="dropdown-item">
                    <div
                      className={`${linkPlatformStyle.linkedPlatformsMain} ${linkPlatformStyle.socialDropdown}`}
                    >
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
                            <div className={linkPlatformStyle.socialCheck}>
                              <div className="customRadio">
                                <input
                                  type="checkbox"
                                  id="css"
                                  name="check-group"
                                />
                                <label htmlFor="css"></label>
                              </div>
                              {/* HMdesign End */}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Dropdown.Menu>
              </Dropdown>
              <div className={linkPlatformStyle.SocialAccountShow}>
                <OverlayTrigger
                  placement="top"
                  delay={{ show: 250, hide: 400 }}
                  overlay={
                    <Tooltip id="tooltip1">Lovable Products LLC</Tooltip>
                  }
                >
                  <div className={linkPlatformStyle.SelectedSocial}>
                    <Image
                      src="/images/account/avatar.png"
                      alt="whatsapp"
                      width={40}
                      height={40}
                    />
                    <span className={linkPlatformStyle.socialIcons}>
                      <Image
                        src="/images/account/platform/facebook2.svg"
                        alt="whatsapp"
                        width={15}
                        height={15}
                      />
                    </span>
                  </div>
                </OverlayTrigger>
                <OverlayTrigger
                  placement="top"
                  delay={{ show: 250, hide: 400 }}
                  overlay={
                    <Tooltip id="tooltip1">Lovable Products LLC</Tooltip>
                  }
                >
                  <div className={linkPlatformStyle.SelectedSocial}>
                    <Image
                      src="/images/account/avatar.png"
                      alt="whatsapp"
                      width={40}
                      height={40}
                    />
                    <span className={linkPlatformStyle.socialIcons}>
                      <Image
                        src="/images/account/platform/messanger2.svg"
                        alt="whatsapp"
                        width={15}
                        height={15}
                      />
                    </span>
                  </div>
                </OverlayTrigger>
                <OverlayTrigger
                  placement="top"
                  delay={{ show: 250, hide: 400 }}
                  overlay={
                    <Tooltip id="tooltip1">Lovable Products LLC</Tooltip>
                  }
                >
                  <div className={linkPlatformStyle.SelectedSocial}>
                    <Image
                      src="/images/account/avatar.png"
                      alt="whatsapp"
                      width={40}
                      height={40}
                    />
                    <span className={linkPlatformStyle.socialIcons}>
                      <Image
                        src="/images/account/platform/dropbox2.svg"
                        alt="whatsapp"
                        width={15}
                        height={15}
                      />
                    </span>
                  </div>
                </OverlayTrigger>
                <OverlayTrigger
                  placement="top"
                  delay={{ show: 250, hide: 400 }}
                  overlay={
                    <Tooltip id="tooltip1">Lovable Products LLC</Tooltip>
                  }
                >
                  <div className={linkPlatformStyle.SelectedSocial}>
                    <Image
                      src="/images/account/avatar.png"
                      alt="whatsapp"
                      width={40}
                      height={40}
                    />
                    <span className={linkPlatformStyle.socialIcons}>
                      <Image
                        src="/images/account/platform/instagram2.svg"
                        alt="whatsapp"
                        width={15}
                        height={15}
                      />
                    </span>
                  </div>
                </OverlayTrigger>
                <OverlayTrigger
                  placement="top"
                  delay={{ show: 250, hide: 400 }}
                  overlay={
                    <Tooltip id="tooltip1">Lovable Products LLC</Tooltip>
                  }
                >
                  <div className={linkPlatformStyle.SelectedSocial}>
                    <Image
                      src="/images/account/avatar.png"
                      alt="whatsapp"
                      width={40}
                      height={40}
                    />
                    <span className={linkPlatformStyle.socialIcons}>
                      <Image
                        src="/images/account/platform/linkedin.svg"
                        alt="whatsapp"
                        width={15}
                        height={15}
                      />
                    </span>
                  </div>
                </OverlayTrigger>
                <OverlayTrigger
                  placement="top"
                  delay={{ show: 250, hide: 400 }}
                  overlay={
                    <Tooltip id="tooltip1">Lovable Products LLC</Tooltip>
                  }
                >
                  <div className={linkPlatformStyle.SelectedSocial}>
                    <Image
                      src="/images/account/avatar.png"
                      alt="whatsapp"
                      width={40}
                      height={40}
                    />
                    <span className={linkPlatformStyle.socialIcons}>
                      <Image
                        src="/images/account/platform/whatsapp2.svg"
                        alt="whatsapp"
                        width={15}
                        height={15}
                      />
                    </span>
                  </div>
                </OverlayTrigger>
              </div>
            </Form.Group>
          </Col>
          <Col xs={12} sm={12} md={12} lg={12}>
            <Form.Group>
              <Form.Label className="form-label">Add Collaborators</Form.Label>
              <Dropdown className="selectDropdown" autoClose="outside">
                <Dropdown.Toggle
                  variant="primary"
                  id="dropdown-autoclose-outside"
                >
                  2 Selected
                  <Image
                    src="/images/account/platform/arrow-down.svg"
                    alt="arrow"
                    width={24}
                    height={24}
                  />
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <div className="dropdown-item">
                    <div
                      className={`${linkPlatformStyle.linkedPlatformsMain} ${linkPlatformStyle.socialDropdown}`}
                    >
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
                              <h3>The Coninentals</h3>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.socialCheck}>
                              <div className="customRadio">
                                <input
                                  type="checkbox"
                                  id="html"
                                  name="check-group"
                                  defaultChecked
                                />
                                <label htmlFor="html"></label>
                              </div>
                              {/* HMdesign End */}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="dropdown-item">
                    <div
                      className={`${linkPlatformStyle.linkedPlatformsMain} ${linkPlatformStyle.socialDropdown}`}
                    >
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
                              <h3>The Coninentals</h3>
                            </div>
                          </div>
                          <div className={linkPlatformStyle.PlatformCardData}>
                            <div className={linkPlatformStyle.socialCheck}>
                              <div className="customRadio">
                                <input
                                  type="checkbox"
                                  id="css"
                                  name="check-group"
                                />
                                <label htmlFor="css"></label>
                              </div>
                              {/* HMdesign End */}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Dropdown.Menu>
              </Dropdown>
              <div className="customTag">
                <Stack direction="horizontal" gap={2}>
                  <Badge pill className="badge">
                    <div className="badgeGroup">
                      <Image
                        src="/images/account/platform/badge-avatar.png"
                        alt="badge"
                        width={24}
                        height={24}
                        className="badgeAvatar"
                      />
                      <p> Bessie Cooper</p>
                    </div>

                    <Button variant="light" className="closeTag">
                      <Image
                        src="/images/account/platform/close-tag.svg"
                        alt="close"
                        width={16}
                        height={16}
                      />
                    </Button>
                  </Badge>
                  <Badge pill className="badge">
                    <div className="badgeGroup">
                      <Image
                        src="/images/account/platform/badge-avatar.png"
                        alt="badge"
                        width={24}
                        height={24}
                        className="badgeAvatar"
                      />
                      <p> Bessie Cooper</p>
                    </div>

                    <Button variant="light" className="closeTag">
                      <Image
                        src="/images/account/platform/close-tag.svg"
                        alt="close"
                        width={16}
                        height={16}
                      />
                    </Button>
                  </Badge>
                </Stack>
              </div>
            </Form.Group>
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant="primary"
          onClick={handleClose}
          className="btn btn-cancel modal-btn"
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleClose}
          size="lg"
          className="btn btn-theme modal-btn"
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
};

export default AddCategoryModal;
