import React from "react";

import { FaArrowRightLong } from "react-icons/fa6";
const ContactInvite = () => {
  return (
    <div className=" px-[165px] py-[68px] bg-[url('/Rock.png')] w-[1440px] h-[280px]">
      <div className=" flex items-center justify-between">
        {" "}
        <h2 className="font-[DM_sans] text-[40px] text-[#ffffff] font-bold tracking-[5px] leading-[48px]">
          We’re in beta. <br />
          Get your invite <br /> today!
        </h2>
        <div className="flex items-center gap-[16px]">
          <p className="font-[DM_sans] text-[12px] text-[#ffffff] font-bold">
            GET AN INVITE
          </p>
          <FaArrowRightLong className="text-[#FFFFFF]" />
        </div>
      </div>
    </div>
  );
};

export default ContactInvite;
