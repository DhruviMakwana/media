"use client";
import React from "react";
import inboxPostStyle from "./postTitle.module.scss";
import Image from "next/image";

export default function PostTitle() {
  return (
    <>
      <div className={inboxPostStyle.postTitleMain}>
        <div className={inboxPostStyle.postTitleWrp}>
          <div className={inboxPostStyle.postTitleImg}>
            <Image
              src="/images/inbox/avatar2.png"
              alt="avatar"
              width={128}
              height={128}
            />
          </div>
          <div className={inboxPostStyle.postTitleText}>
            <div className={inboxPostStyle.postTitleDec}>
              <p>
                📚🤓 Reading opens up new worlds. I'm currently immersed in a
                captivating fantasy novel! 📖🧚‍♂️
              </p>
            </div>
            <div className={inboxPostStyle.postTitleNumberMain}>
              <div className={inboxPostStyle.postTitleNumber}>
                <div className="post-number">
                  <Image
                    src="/images/inbox/like.svg"
                    alt="avatar"
                    width={18}
                    height={18}
                  />
                  <span>12.5 Reactions</span>
                </div>
                <div className="post-number">
                  <Image
                    src="/images/inbox/message.svg"
                    alt="avatar"
                    width={18}
                    height={18}
                  />
                  <span>1255 Comments</span>
                </div>
                <div className="post-number">
                  <Image
                    src="/images/inbox/share.svg"
                    alt="avatar"
                    width={18}
                    height={18}
                  />
                  <span>12 Shares</span>
                </div>
              </div>
              <div className={inboxPostStyle.postTitleDate}>
                <span>Post Created on</span>
                <p>09-06-2025 06:54:12 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
