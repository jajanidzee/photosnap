import { StaticImageData } from "next/image";
import React from "react";
import Image from "next/image";
type Repo = {
  image: StaticImageData;
  htext: string;
  ptext: string;
  hclassName: string;
};
const HomeEmbedDivs = ({ image, htext, ptext, hclassName }: Repo) => {
  return (
    <div className="">
      <div className="w-[320px] text-center">
        <div className="flex justify-center w-[350px]">
          <Image src={image} alt="Image" className=""></Image>
        </div>
        <h1
          className={`${hclassName} font-[DM_sans] font-bold text-[#000000] text-[18px] mt-[48px] mb-[16px]`}
        >
          {htext}
        </h1>
        <p className="font-[DM_sans] font-normal text-[#979797] text-[15px]">
          {ptext}
        </p>
      </div>
    </div>
  );
};

export default HomeEmbedDivs;
