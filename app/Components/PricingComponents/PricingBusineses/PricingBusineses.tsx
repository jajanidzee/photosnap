"use client";
import React from "react";
import { motion } from "motion/react";
import { FaArrowRightLong } from "react-icons/fa6";
const PricingBusineses = () => {
  return (
    <div className="mt-[120px]">
      <div className="flex items-center justify-center mb-[48px]">
        <p className="font-[DM_sans] text-[18px] text-[#000000] font-bold">
          Monthly
        </p>
        <FaArrowRightLong className="text-[#000000] mx-[32px]" />
        <p className="font-[DM_sans] text-[18px] text-[#979797] font-bold">
          Yearly
        </p>
      </div>
      <div className="flex gap-[30px] justify-center">
        <div className="w-[350px] bg-[#F5F5F5] px-[40px] py-[56px] text-center mt-[32px]">
          <h1 className="font-[DM_sans] text-[24px] text-[#000000] font-bold">
            Basic
          </h1>
          <p className="mt-[18px] font-[DM_sans] text-[15px] text-[#979797] font-normal">
            Includes basic usage of our platform. Recommended for new and
            aspiring photographers.
          </p>
          <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold mt-[40px]">
            $19.00
          </h2>
          <p className="font-[DM_sans] text-[12px] text-[#979797] font-normal">
            per month
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="w-[270px] px-[41px] py-[12px] bg-[#000000] ont-[DM_sans] text-[15px] text-[#FFFFFF] font-bold mt-[40px] cursor-pointer"
          >
            PICK PLAN
          </motion.button>
        </div>
        <div className="w-[350px] px-[40px] pb-[71px] text-center bg-[#000000] relative">
          {" "}
          <hr className="w-[350px] h-[6px] bg-linear-to-l from-[#5A77FF] to-[#BC7198] via-[#FFC593] absolute left-[0] " />
          <h1 className="font-[DM_sans] text-[24px] text-[#ffffff] font-bold mt-[82px]">
            Pro
          </h1>
          <p className="mt-[18px] font-[DM_sans] text-[15px] text-[#979797] font-normal">
            More advanced features available. Recommended for photography <br />
            veterans and professionals.
          </p>
          <h2 className="font-[DM_sans] text-[40px] text-[#ffffff] font-bold mt-[40px]">
            $39.00
          </h2>
          <p className="font-[DM_sans] text-[12px] text-[#979797] font-normal">
            per month
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="w-[270px] px-[41px] py-[12px] bg-[#ffffff] ont-[DM_sans] text-[15px] text-[#000000] font-bold mt-[40px] cursor-pointer"
          >
            PICK PLAN
          </motion.button>
        </div>
        <div className="w-[350px] bg-[#F5F5F5] px-[40px] py-[56px] text-center mt-[32px]">
          <h1 className="font-[DM_sans] text-[24px] text-[#000000] font-bold">
            Business
          </h1>
          <p className="mt-[18px] font-[DM_sans] text-[15px] text-[#979797] font-normal ">
            Additional features available such as more detailed metrics.
            Recommended for <br /> business owners.
          </p>
          <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold mt-[40px]">
            $99.00
          </h2>
          <p className="font-[DM_sans] text-[12px] text-[#979797] font-normal">
            per month
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="w-[270px] px-[41px] py-[12px] bg-[#000000] ont-[DM_sans] text-[15px] text-[#ffffff] font-bold mt-[40px] cursor-pointer"
          >
            PICK PLAN
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default PricingBusineses;
