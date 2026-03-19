"use client";
import React from "react";
import Image from "next/image";
import dashboardStyle from "../../../../styles/account.module.scss";
import postListStyle from "./postList.module.scss";
import InboxHeder from "../../inbox-header/inboxHeader";
import PostTitle from "../post-title/postTitle";
import PostBox from "../post/postBox";

export default function PostList() {
  return (
    <>
      <section className={dashboardStyle.dashboardSection}>
        <InboxHeder />

        <div
          className={`${dashboardStyle.dashboardContent} p-0 align-items-start bg-theme-light`}
        >
          <div className={postListStyle.postList}>
            <PostTitle />
            <div className={postListStyle.postCardMain}>
              <PostBox />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
