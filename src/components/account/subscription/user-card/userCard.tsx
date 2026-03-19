import React from "react";
import userCardStyle from "./userCard.module.scss";
import { ProgressBar } from "react-bootstrap";

export default function UserCard({ title, userNum }: any) {
  // Split the userNum like "02/10"
  const [usedStr, totalStr] = userNum.split("/");
  const used = parseInt(usedStr, 10);
  const total = parseInt(totalStr, 10);

  const progress =
    total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0;

  return (
    <div className={userCardStyle.planBoxCard}>
      <div className={userCardStyle.planBoxCardHead}>
        <p className={userCardStyle.cardHeadTitle}>{title}</p>
        <p className={userCardStyle.cardUserNum}>{userNum}</p>
      </div>
      <ProgressBar
        now={progress}
        label={`${progress}%`}
        visuallyHidden
        className={userCardStyle.progressBar}
      />
    </div>
  );
}
