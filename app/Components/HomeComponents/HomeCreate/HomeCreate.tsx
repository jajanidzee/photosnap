"use client";
import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import BitmapImg from "../../../../public/Bitmap.png";
import Image from "next/image";
import { motion } from "motion/react";
const HomeCreate = () => {
  return (
    <div className="flex ">
      <div className="w-[610px] bg-[#000000] py-[173px]  gap-[106px] flex items-center pr-[54px] md:pr-[111px] ">
        <hr className="w-[6px] h-[304px] bg-linear-to-b from-[#5A77FF] to-[#BC7198] via-[#FFC593] " />
        <div>
          <h2 className="font-[DM_Sans] text-[40px] text-[#ffffff] font-bold uppercase leading-[48px]">
            Create and share your photo stories.{" "}
          </h2>
          <p className="font-[DM_sans] text-[15px] text-[#D8D7D7] font-normal mt-[21px] leading-[25px]">
            Photosnap is a platform for photographers and visual storytellers.
            We make it easy to share photos, tell <br /> stories and connect
            with others.
          </p>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="flex items-center mt-[48px] gap-[17px] cursor-pointer "
          >
            <p className="font-[DM_sans] text-[12px] text-[#ffffff] font-bold">
              GET AN INVITE
            </p>
            <FaArrowRightLong className="text-[#FFFFFF]" />
          </motion.div>
        </div>
      </div>
      <Image
        src={BitmapImg}
        alt="BitmapImg"
        className=" overflow-hidden object-cover "
      ></Image>
    </div>
  );
};

export default HomeCreate;
