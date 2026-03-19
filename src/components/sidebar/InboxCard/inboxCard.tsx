import React from "react";
import inboxCardStyle from "./InboxCard.module.scss";
import Link from "next/link";
import Image from "next/image";
import { Dropdown, Form } from "react-bootstrap";

export default function InboxCard() {
  return (
    <>
      <Link href="#" className={`${inboxCardStyle.inboxSidebarCard} `}>
        <div className={`${inboxCardStyle.inboxSidebarCardTitle}`}>
          <div className={`${inboxCardStyle.inboxSidebarCardName}`}>
            <Image
              src="/images/sidebar/icons/inbox-facebook.svg"
              alt="facebook"
              width={18}
              height={18}
            />
            <h6>/ jeremylevy</h6>
          </div>
          <div className={`${inboxCardStyle.rightBox}`}>
            <div className={`${inboxCardStyle.activeDot}`}></div>
            <div className={`${inboxCardStyle.messageBox}`}>
              <Image
                src="/images/inbox/message-text.svg"
                alt="message"
                width={18}
                height={18}
              />
            </div>
          </div>
        </div>
        <div className={`${inboxCardStyle.postComment}`}>
          <div className={`${inboxCardStyle.postCommentGroup}`}>
            <Image
              src="/images/inbox/avatar.png"
              alt="avatar"
              width={22}
              height={22}
            />
            <p className={`${inboxCardStyle.postCommentHead}`}>
              Theresa Webb <span>added a comment.</span>
            </p>
          </div>
          <p className={`${inboxCardStyle.postCommentText}`}>
            🚴‍♀️🌳 Biking in the park is so refreshing. I always feel energized
            afterward! 🌞💦
          </p>
        </div>

        <div className={`${inboxCardStyle.inboxSentiment}`}>
          <Dropdown className="SentimentDropdown active">
            <Dropdown.Toggle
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
            </Dropdown.Toggle>

            <Dropdown.Menu className="Sentiment-dropdown-menu">
              <Dropdown.Item href="#/action-1" className="active">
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
              </Dropdown.Item>
              <Dropdown.Item href="#/action-1">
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
              </Dropdown.Item>
              <Dropdown.Item href="#/action-1">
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
              </Dropdown.Item>
              <Dropdown.Item href="#/action-1">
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
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
          <span className={`${inboxCardStyle.cardTime}`}>05 Mins Ago</span>
        </div>
      </Link>
    </>
  );
}
