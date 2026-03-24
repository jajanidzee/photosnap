import React from "react";
import Image from "next/image";
import TriangeImg from "../../../public/triangle.png";
import PhotoSnapImg from "../../../public/PHOTOSNAP.png";
import Link from "next/link";
import { motion } from "motion/react";
const Header = () => {
  return (
    <div className="bg-[#FFFFFF] py-4 px-10  flex justify-around">
      <div className="flex items-center gap-2">
        <Image src={TriangeImg} alt="TriangeImg"></Image>
        <Link href="/">
          <Image src={PhotoSnapImg} alt="PhotoSnapImg"></Image>
        </Link>
      </div>
      <ul className="font-[DM_sans] text-[12px] text-[#000000] font-bold gap-[37px] flex items-center">
        <li>
          <Link href="/about">STORIES</Link>
        </li>
        <li>
          <Link href="/contact">FEATURES</Link>
        </li>
        <li>
          <Link href="/pricing">PRICING</Link>
        </li>
      </ul>
      <button className="w-[158px] h-[40px] bg-[#000000] text-[#FFFFFF] py-[12px] px-[24px] font-[DM_sans] text-[12px] font-bold">
        GET AN INVITE
      </button>
    </div>
  );
};

export default Header;
