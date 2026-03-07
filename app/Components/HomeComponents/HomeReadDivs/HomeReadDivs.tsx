import React from "react";
import Image, { StaticImageData } from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
type props = {
  image: StaticImageData;
  htext: string;
  ptext: string;
  read: string;
};
const HomeReadDivs = ({ image, htext, ptext, read }: props) => {
  return (
    <div className=" relative flex ">
      <Image
        src={image}
        alt="image"
        className="w-[360px] h-[500px] bg-red-300"
      ></Image>
      <div className="absolute top-[361px] left-[40px]">
        <h2 className="font-[DM_sans] font-bold text-[#FFFFFF] text-[18px] mb-[4px]">
          {htext}
        </h2>
        <p className="font-[DM_sans] font-normal text-[#FFFFFF] text-[13px]">
          {ptext}
        </p>
        <hr className="h-[1px] w-[280px] text-[#979797] mt-[16px] mb-[20px]" />
        <div className="flex items-center gap-[147px]">
          <p className="font-[DM_sans] font-bold text-[#FFFFFF] text-[12px]">
            {read}
          </p>
          <FaArrowRightLong className="text-[#ffffff]" />
        </div>
      </div>
    </div>
  );
};

export default HomeReadDivs;
