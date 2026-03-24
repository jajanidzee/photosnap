"use client";
import React from "react";
import Image, { StaticImageData } from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "motion/react";
type Props = {
  image: StaticImageData;
  htext: string;
  ptext: string;
  read: string;
  date: string;
  imageclassname: any;
  divclassname: any;
};
const HomeReadDivs = ({
  image,
  htext,
  ptext,
  read,
  date,
  imageclassname,
  divclassname,
}: Props) => {
  return (
    <div className=" relative flex  ">
      <Image
        src={image}
        alt="image"
        className={` ${imageclassname} w-[360px] h-[500px] object-cover 
         `}
      ></Image>
      <div className={`${divclassname}absolute top-[361px] left-[40px]`}>
        <p className="mb-[4px] font-[DM_sans] font-normal text-[#FFFFFF] text-[13px] ">
          {date}
        </p>
        <h2 className="font-[DM_sans] font-bold text-[#FFFFFF] text-[18px] mb-[4px]">
          {htext}
        </h2>
        <p className="font-[DM_sans] font-normal text-[#FFFFFF] text-[13px]">
          {ptext}
        </p>
        <hr className="h-[1px] w-[280px] text-[#979797] mt-[16px] mb-[20px]" />
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => console.log("hover started!")}
          className="flex items-center gap-[147px] cursor-pointer"
        >
          <p className="font-[DM_sans] font-bold text-[#FFFFFF] text-[12px]">
            {read}
          </p>
          <FaArrowRightLong className="text-[#ffffff]" />
        </motion.div>
      </div>
    </div>
  );
};

export default HomeReadDivs;
