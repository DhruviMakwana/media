"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import postStyle from "./post.module.scss";
import Link from "next/link";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
} from "react-bootstrap";
import InboxSearch from "../inbox-search/inboxSearch";

export default function PostBox() {
  const [showReplySearch, setShowReplySearch] = useState(false);
  const postBoxRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: { target: any }) => {
      if (postBoxRef.current && !postBoxRef.current.contains(event.target)) {
        setShowReplySearch(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <>
      <div
        ref={postBoxRef}
        className={`${postStyle.postBox} ${postStyle.ifNesting}`}
      >
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div className={postStyle.postCard}>
                <div className={postStyle.postCardUpload}>
                  <div className={postStyle.postUploadImage}>
                    <Image
                      src="/images/inbox/upload-img.png"
                      alt="upload"
                      width={220}
                      height={153}
                    />
                  </div>
                </div>
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link
                      href="#"
                      className="post-card-reply"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowReplySearch((prev) => !prev);
                      }}
                    >
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
        {showReplySearch && (
          <div className={`${postStyle.postBoxReplySearch}`}>
            <InboxSearch />
          </div>
        )}
      </div>
      <div className={`${postStyle.postBox} ${postStyle.nestingPost}`}>
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div className={postStyle.postCard}>
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link href="#" className="post-card-reply">
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${postStyle.postBox} ${postStyle.nestingPost}`}>
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div
                className={`${postStyle.postCard} ${postStyle.postCardGray}`}
              >
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link href="#" className="post-card-reply">
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${postStyle.postBox}`}>
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div className={postStyle.postCard}>
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link href="#" className="post-card-reply">
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${postStyle.postBox}`}>
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div className={postStyle.postCard}>
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link href="#" className="post-card-reply">
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${postStyle.postBox}`}>
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div className={postStyle.postCard}>
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link href="#" className="post-card-reply">
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${postStyle.postBox}`}>
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div className={postStyle.postCard}>
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link href="#" className="post-card-reply">
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${postStyle.postBox}`}>
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div className={postStyle.postCard}>
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link href="#" className="post-card-reply">
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${postStyle.postBox}`}>
        <div className={postStyle.postBoxWrapper}>
          <div className={postStyle.postContentTime}>
            <p className={postStyle.postCmtName}>
              Theresa Webb <span>added a comment.</span>
            </p>
            <p className={postStyle.postCmtDate}>10 Minutes Ago</p>
          </div>
          <div className={postStyle.postBoxGroup}>
            <div className={postStyle.postBoxImage}>
              <Image
                src="/images/inbox/avatar.png"
                alt="avatar"
                width={32}
                height={32}
              />
            </div>
            <div className={postStyle.postContent}>
              <div className={postStyle.postCard}>
                <div className={postStyle.postCardTitle}>
                  <h5>Interesting</h5>
                </div>
                <div className={postStyle.postCardReplyMain}>
                  <div className={postStyle.postCardReply}>
                    <Link href="#" className="post-card-like">
                      <Image
                        src="/images/inbox/heart.svg"
                        alt="like"
                        width={16}
                        height={16}
                      />
                      <span>8.4 k</span>
                    </Link>

                    <Link href="#" className="post-card-reply">
                      <Image
                        src="/images/inbox/redo.svg"
                        alt="reply"
                        width={16}
                        height={16}
                      />
                      <span>3 Replies</span>
                    </Link>

                    <Link href="#" className="post-card-generate">
                      <Image
                        src="/images/inbox/generate.svg"
                        alt="generate"
                        width={16}
                        height={16}
                      />
                      <span>Generate Reply</span>
                    </Link>
                  </div>
                  <Dropdown className="SentimentDropdown">
                    <DropdownToggle
                      id="dropdown-button-dark-example1"
                      variant="secondary"
                      className="Sentiment-dropdown-toggle"
                    >
                      <div className="dropdown-toggle-text">
                        <Image
                          src="/images/inbox/smileys.svg"
                          alt="arrow"
                          width={15}
                          height={15}
                        />
                        <span>Sentiment</span>
                      </div>
                      <Image
                        src="/images/inbox/arrow-down.svg"
                        alt="arrow"
                        width={12}
                        height={12}
                        className="arrow-icon"
                      />
                    </DropdownToggle>

                    <DropdownMenu className="Sentiment-dropdown-menu">
                      <DropdownItem href="#/action-1" className="active">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/positive.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Positive</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/negative.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Negative</span>
                          </div>
                        </div>
                      </DropdownItem>
                      <DropdownItem href="#/action-1">
                        <div className="dropdown-item-text">
                          <div className="auto-assigned">
                            <Image
                              src="/images/inbox/auto-assign.svg"
                              alt="arrow"
                              width={12}
                              height={12}
                            />
                            <span>Auto Assigned</span>
                          </div>
                          <div className="dropdown-item-text-group">
                            <Image
                              src="/images/inbox/neutral.svg"
                              alt="arrow"
                              width={15}
                              height={15}
                            />
                            <span>Neutral</span>
                          </div>
                        </div>
                      </DropdownItem>
                    </DropdownMenu>
                  </Dropdown>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
