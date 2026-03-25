"use client";
import React from "react";
import Image from "next/image";
import TriangeImg from "../../../public/triangle.png";
import PhotoSnapWhiteImg from "../../../public/PHOTOSNAPWHITE.png";
import HomeSiteDivs from "../HomeComponents/HomeSiteDivs/HomeSiteDivs";
import FacebookImage from "../../../public/Facebook.png";
import YoutubeImage from "../../../public/Youtube.png";
import twitterImage from "../../../public/Twitter.png";
import PinterestImage from "../../../public/Pinterest.png";
import InstagramImage from "../../../public/Instagram.png";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "motion/react";
const Footer = () => {
  return (
    <div className="bg-[#000000] py-[64px] pr-[39px] md:pr-[165px] pl-[39px] md:pl-[171px] flex items-start justify-between">
      <div className="  items-center gap-[125px] flex-row md:flex">
        <div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="flex items-center gap-[8px] cursor-pointer"
          >
            <Image src={TriangeImg} alt="TriangeImg"></Image>{" "}
            <Image
              src={PhotoSnapWhiteImg}
              alt="PhotoSnapWhiteImg"
              className="text-white"
            ></Image>
          </motion.div>
          <div className="flex items-center gap-[13.33px] mt-[86.87px]">
            {" "}
            <HomeSiteDivs links={FacebookImage} />
            <HomeSiteDivs links={YoutubeImage} />
            <HomeSiteDivs links={twitterImage} />
            <HomeSiteDivs links={PinterestImage} />{" "}
            <HomeSiteDivs links={InstagramImage} />
          </div>
        </div>
        <ul className=" flex flex-row md:flex-col gap-[19px] font-[DM_sans] text-[12px] text-[#FFFFFF] font-bold   ">
          <motion.li
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="cursor-pointer"
          >
            HOME
          </motion.li>
          <motion.li
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="cursor-pointer"
          >
            STORIES
          </motion.li>
          <motion.li
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="cursor-pointer"
          >
            FEATURES
          </motion.li>
          <motion.li
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => console.log("hover started!")}
            className="cursor-pointer"
          >
            PRICING
          </motion.li>
        </ul>
      </div>
      <div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => console.log("hover started!")}
          className="flex items-center gap-[16px] justify-end cursor-pointer"
        >
          {" "}
          <p className="font-[DM_sans] text-[12px] text-[#ffffff] font-bold">
            GET AN INVITE
          </p>
          <FaArrowRightLong className="text-[#FFFFFF]" />
        </motion.div>
        <p className="font-[DM_sans] text-[15px] text-[#979797] font-normal mt-[120px] cursor-pointer hover:underline">
          Copyright 2019. All Rights Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
