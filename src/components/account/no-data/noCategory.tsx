import Image from "next/image";
import React from "react";

export default function NoCategory() {
  return (
    <>
      <div className="noDataMain">
        <div className="noDataMainImg">
          <Image
            src="/images/no-data/no-data-1.png"
            alt="no category"
            width={247}
            height={156}
          />
          <p>No categories added yet.</p>
        </div>
      </div>
    </>
  );
}
