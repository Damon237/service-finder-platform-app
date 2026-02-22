import Image from "next/image";
import React from "react";

function BusinessInfo({ business }) {
  const imageUrl = business?.images?.[0]?.url;

  if (!imageUrl) {
    return <p>No image available</p>;
  }

  return (
    <div>
      <Image
        src={imageUrl}
        alt={business?.name || "Business image"}
        width={300}
        height={300}
        priority
        unoptimized={false}
      />
    </div>
  );
}

export default BusinessInfo;
