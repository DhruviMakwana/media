"use client";
import React, { useRef } from "react";
import inboxSearchStyle from "../../../../styles/inboxSearch.module.scss";
import Image from "next/image";
import { Form } from "react-bootstrap";
import Link from "next/link";
import Dropdown from "react-bootstrap/Dropdown";

const InboxSearch = () => {
  const fileInputRef = useRef(null);

  const handlePaperclipClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    console.log("Selected file:", file);
  };
  return (
    <>
      <div className={`${inboxSearchStyle["btm-search-box"]}`}>
        <div className={inboxSearchStyle["card-top"]}>
          <div className={inboxSearchStyle["card-img"]}>
            <Image
              src="/images/search-box/icn-ai.svg"
              width={20}
              height={20}
              alt="search-icon"
            />
          </div>
          <ul>
            <li>You vibed with a post!</li>
            <li>You flexed a photo!</li>
            <li>You dropped a comment on a vid!</li>
            <li>Someone liked your post!</li>
            <li>You received a new follower!</li>
          </ul>
        </div>
        <div className={inboxSearchStyle["card-middle"]}>
          <Form.Group
            className="form-group"
            style={{ position: "relative", width: "100%" }}
          >
            <Form.Control
              type="email"
              placeholder="Add Your Reply here"
              className={`${inboxSearchStyle["inbox-search-box"]} input-filled`}
            />
            <div className={inboxSearchStyle["right-icons"]}>
              <div
                className={inboxSearchStyle["upload-file"]}
                onClick={handlePaperclipClick}
              >
                <Image
                  src="/images/search-box/paperclip.svg"
                  width={24}
                  height={24}
                  alt="paperclip"
                />
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  style={{ display: "none" }}
                />
              </div>

              <div
                className={inboxSearchStyle["dropdown-emoji"]}
                style={{ cursor: "pointer" }}
              >
                <Dropdown>
                  <Dropdown.Toggle
                    id="dropdown-basic"
                    className={inboxSearchStyle["dropdown-toggle"]}
                  >
                    <Image
                      src="/images/search-box/mood.svg"
                      width={24}
                      height={24}
                      alt="mood"
                    />
                  </Dropdown.Toggle>
                  <Dropdown.Menu className={inboxSearchStyle["dropdown-menu"]}>
                    <ul>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={"#"}
                          className={inboxSearchStyle["dropdown-item"]}
                        >
                          <Image
                            src="/images/search-box/emoji.svg"
                            width={24}
                            height={24}
                            alt="emoji"
                          />
                        </Link>
                      </li>
                    </ul>
                    <div className={inboxSearchStyle["dropdown-plus"]}>
                      <Image
                        src="/images/search-box/plus.svg"
                        width={24}
                        height={24}
                        alt="plus"
                      />
                    </div>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
          </Form.Group>
          <Link href={"#"} className={inboxSearchStyle["card-right"]}>
            <Image
              src="/images/search-box/send.svg"
              width={24}
              height={24}
              alt="send"
            />
          </Link>
        </div>
      </div>
    </>
  );
};

export default InboxSearch;
