"use client";
import React from "react";
import { motion } from "motion/react";
import { FaArrowRightLong } from "react-icons/fa6";
const PricingBusineses = () => {
  return (
    <div className="mt-[120px]">
      <div className="flex items-center justify-center mb-[48px] ">
        <p className="font-[DM_sans] text-[18px] text-[#000000] font-bold">
          Monthly
        </p>
        <FaArrowRightLong className="text-[#000000] mx-[32px]" />
        <p className="font-[DM_sans] text-[18px] text-[#979797] font-bold">
          Yearly
        </p>
      </div>
      <div className=" flex-row md:flex gap-[30px] justify-center ">
        <div className="md:w-[350px] w-full bg-[#F5F5F5] px-[40px] py-[56px] text-center mt-[32px] md:flex-col flex items-start  ">
          <div>
            {" "}
            <h1 className="font-[DM_sans] text-[24px] text-[#000000] font-bold">
              Basic
            </h1>
            <p className="mt-[18px] font-[DM_sans] text-[15px] text-[#979797] font-normal w-[270px]">
              Includes basic usage of our platform. Recommended for new and
              aspiring photographers.
            </p>
            <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold mt-[40px] md:block hidden">
              $19.00
            </h2>
            <p className="font-[DM_sans] text-[12px] text-[#979797] font-normal md:block hidden">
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
          <div>
            <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold mt-[40px]  md:hidden block">
              {" "}
              $19.00
            </h2>
            <p className="font-[DM_sans] text-[12px] text-[#979797] md:hidden block font-normal">
              per month
            </p>
          </div>
        </div>
        <div className="w-full md:w-[350px] px-[40px] pb-[71px] text-center bg-[#000000] relative flex md:flex-col items-start">
          {" "}
          <div>
            <hr className="w-[350px] h-[6px] bg-linear-to-l from-[#5A77FF] to-[#BC7198] via-[#FFC593] absolute left-[0] " />
            <h1 className="font-[DM_sans] text-[24px] text-[#ffffff] font-bold mt-[82px]">
              Pro
            </h1>
            <p className="mt-[18px] font-[DM_sans] text-[15px] text-[#979797] font-normal  w-[270px]">
              More advanced features available. Recommended for photography{" "}
              <br />
              veterans and professionals.
            </p>
            <h2 className="font-[DM_sans] text-[40px] text-[#ffffff] font-bold mt-[40px] md:block hidden">
              $39.00
            </h2>
            <p className="font-[DM_sans] text-[12px] text-[#979797] font-normal md:block hidden">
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
          <div>
            {" "}
            <h2 className="font-[DM_sans] text-[40px] text-[#ffffff] font-bold mt-[40px] md:hidden block">
              $39.00
            </h2>{" "}
            <p className="font-[DM_sans] text-[12px] text-[#979797] font-normal md:hidden block"></p>
          </div>
        </div>
        <div className="md:w-[350px] w-full bg-[#F5F5F5] px-[40px] py-[56px] text-center mt-[32px] flex md:flex-col ">
          <div>
            {" "}
            <h1 className="font-[DM_sans] text-[24px] text-[#000000] font-bold">
              Business
            </h1>
            <p className="mt-[18px] font-[DM_sans] text-[15px] text-[#979797] font-normal  w-[270px] ">
              Additional features available such as more detailed metrics.
              Recommended <br /> for business owners.
            </p>
            <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold mt-[40px] md:block hidden flex-wrap">
              $99.00
            </h2>
            <p className="font-[DM_sans] text-[12px] text-[#979797] font-normal md:block hidden">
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
          <div>
            {" "}
            <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold mt-[40px] md:hidden block">
              $99.00
            </h2>
            <p className="font-[DM_sans] text-[12px] text-[#979797] font-normal md:hidden block">
              per month
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingBusineses;
