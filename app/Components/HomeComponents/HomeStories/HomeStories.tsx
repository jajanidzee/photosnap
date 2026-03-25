"use client";
import React from "react";
import BitmapComputerImg from "../../../../public/BitmapComputer.jpg";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "motion/react";
const HomeStories = () => {
  return (
    <div className="flex ">
      <Image
        src={BitmapComputerImg}
        alt="BitmapComputerImg"
        className="overflow-hidden object-left md:object-cover"
      ></Image>
      <div className="w-[610px] bg-[#FFFFFF] py-[136px] px-[112px] gap-[106px] flex items-center ">
        <div>
          <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold uppercase leading-[48px]">
            BEAUTIFUL STORIES <br /> EVERY TIME
          </h2>
          <p className="font-[DM_sans] text-[15px] text-[#979797] font-normal mt-[21px] leading-[25px]">
            We provide design templates to ensure your stories <br /> look
            terrific. Easily add photos, text, embed maps and <br /> media from
            other networks. Then share your story with <br /> everyone.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="flex items-center mt-[48px] gap-[17px]"
          >
            <p className="font-[DM_sans] text-[12px] text-[#000000] font-bold cursor-pointer">
              VIEW THE STORIES
            </p>
            <FaArrowRightLong className="text-[#000000]" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HomeStories;
