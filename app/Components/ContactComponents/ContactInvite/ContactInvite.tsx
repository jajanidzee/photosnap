"use client";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "motion/react";
const ContactInvite = () => {
  return (
    <div className="px-[0px] md:px-[165px] py-[0px] md:py-[68px] bg-[url('/Rock.png')] w-[1440px] h-[280px] overflow-hidden ">
      <div className=" flex items-center justify-between">
        {" "}
        <h2 className="font-[DM_sans] text-[40px] text-[#ffffff] font-bold tracking-[5px] leading-[48px]">
          We’re in beta. <br />
          Get your invite <br /> today!
        </h2>
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => console.log("hover started!")}
          className="flex items-center gap-[16px] cursor-pointer"
        >
          <p className="font-[DM_sans] text-[12px] text-[#ffffff] font-bold">
            GET AN INVITE
          </p>
          <FaArrowRightLong className="text-[#FFFFFF]" />
        </motion.div>
      </div>
    </div>
  );
};

export default ContactInvite;
