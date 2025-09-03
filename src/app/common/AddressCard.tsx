"use client";
import React from "react";
import "./addressCard.css";

interface AddressCardProps {
  address?: string | false | undefined; // Define the type of the address prop
}
const AddressCard: React.FC<AddressCardProps> = ({ address }) => {
  return (
    <div
      style={{ color: "#8e8e8e", fontWeight: 600, fontSize: "16px" }}
      className="tooltip"
    >
      Address: {address && `${address?.slice(0, 6)}...${address?.slice(-4)}`}
      <p className="tooltiptext">{address}</p>
    </div>
  );
};

export default AddressCard;
