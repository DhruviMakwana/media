import React from "react";
import Style from "./style.module.scss";
import postStyle from "../comment/post/post.module.scss";
import Image from "next/image";
import Link from "next/link";
import { Dropdown, DropdownItem, DropdownMenu, DropdownToggle } from "react-bootstrap";
import InboxSearch from "../comment/inbox-search/inboxSearch";
import { ST } from "next/dist/shared/lib/utils";
import dashboardStyle from "../../../styles/account.module.scss";
// import MessageHeader from "./style.module.scss";
import MessageHeader from "../message-header/messageHeader";

export default function Message() {
    return (
        <>

            <section className={dashboardStyle.dashboardSection}>
                <MessageHeader />
                <div className={`${dashboardStyle.dashboardContent} p-0 align-items-start bg-theme-light`}>
                    <div className={Style['message-module']}>
                        <div className={Style['middle-content']}>
                            <div className={Style['message-details']}>
                                <div className={`${postStyle.postBox} `}>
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
                                                        <h5>📚🤓 Reading opens up new worlds. I'm currently immersed in a captivating fantasy novel! 📖🧚‍♂</h5>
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
                                                                <span>Like</span>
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
                                                                        src="/images/inbox/positive.svg"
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
                                <div className={Style['message-left']}>
                                    <p className={Style['message-time']}>05 Minutes Ago</p>
                                    <div className={Style['message-card']}>
                                        <div className={Style['message-bubble']}>
                                            <h5>Hi there! I'm sorry to hear that you received a damaged product. Let's get that sorted out for you. Would you prefer a return or an exchange? Just let me know!
                                                Picture of the author</h5>
                                        </div>
                                        <div className={Style['message-avatar']}>
                                            <Image
                                                src="/images/inbox/avatar.png"
                                                alt="avatar"
                                                width={32}
                                                height={32}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className={Style['inbox-btm']}>
                                <InboxSearch />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
}
