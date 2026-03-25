"use client";
import React from "react";
import Image from "next/image";
import TriangeImg from "../../../public/triangle.png";
import PhotoSnapImg from "../../../public/PHOTOSNAP.png";
import Link from "next/link";
import { motion } from "motion/react";
const Header = () => {
  return (
    <div className="bg-[#FFFFFF]  py-2 md:py-4 px-5 md:px-10  flex justify-around">
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => console.log("hover started!")}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Image src={TriangeImg} alt="TriangeImg"></Image>
        <Link href="/">
          <Image src={PhotoSnapImg} alt="PhotoSnapImg"></Image>
        </Link>
      </motion.div>
      <ul className="font-[DM_sans] text-[12px] text-[#000000] font-bold gap-[37px] flex items-center">
        <motion.li
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => console.log("hover started!")}
          className="cursor-pointer"
        >
          <Link href="/about">STORIES</Link>
        </motion.li>
        <motion.li
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => console.log("hover started!")}
          className="cursor-pointer"
        >
          <Link href="/contact">FEATURES</Link>
        </motion.li>
        <motion.li
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onHoverStart={() => console.log("hover started!")}
          className="cursor-pointer"
        >
          <Link href="/pricing">PRICING</Link>
        </motion.li>
      </ul>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onHoverStart={() => console.log("hover started!")}
        className="w-[158px] h-[40px] bg-[#000000] text-[#FFFFFF] py-[12px] px-[24px] font-[DM_sans] text-[12px] font-bold cursor-pointer"
      >
        GET AN INVITE
      </motion.button>
    </div>
  );
};

export default Header;
