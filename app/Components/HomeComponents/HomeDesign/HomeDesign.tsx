"use client";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import BitmapCameraImg from "../../../../public/BitmapCamera.jpg";
import Image from "next/image";
import { motion } from "motion/react";
const HomeDesign = () => {
  return (
    <div className="flex ">
      <div className="w-[610px] bg-[#ffffff] py-[173px] px-[112px] gap-[106px] flex items-center ">
        <div>
          <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold uppercase leading-[48px]">
            DESIGNED FOR EVERYONE
          </h2>
          <p className="font-[DM_sans] text-[15px] text-[#979797] font-normal mt-[21px] leading-[25px]">
            Photosnap is a platform for photographers and visual storytellers.
            We make it easy to share photos, tell <br /> stories and connect
            with others.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="flex items-center mt-[48px] gap-[17px] cursor-pointer"
          >
            <p className="font-[DM_sans] text-[12px] text-[#000000] font-bold">
              VIEW THE STORIES
            </p>
            <FaArrowRightLong className="text-[#000000]" />
          </motion.div>
        </div>
      </div>
      <Image
        src={BitmapCameraImg}
        alt="BitmapCameraImg"
        className="overflow-hidden object-cover"
      ></Image>
    </div>
  );
};

export default HomeDesign;
