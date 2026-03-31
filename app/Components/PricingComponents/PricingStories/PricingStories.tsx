import React from "react";
import CameraGirlImage from "../../../../public/CameraGirl.jpg";
import Image from "next/image";
const PricingStories = () => {
  return (
    <div>
      <div className="flex ">
        <div className="py-[173px] pr-[111px] flex items-start bg-black w-[610px]">
          <hr className="w-[6px] h-[144px] bg-linear-to-b from-[#5A77FF] to-[#BC7198] via-[#FFC593] " />
          <div className="ml-[106px]">
            <h3 className="font-[DM_sans] text-[40px] text-[#ffffff] font-bold">
              PRICING
            </h3>
            <p className="font-[DM_sans] text-[15px] text-[#979797] font-normal mt-[21px]">
              Create a your stories, Photosnap is a platform for <br />{" "}
              photographers and visual storytellers. It’s the simple <br /> way
              to create and share your photos.
            </p>
          </div>
        </div>
        <Image
          src={CameraGirlImage}
          alt="CampCameraImage"
          className="overflow-hidden object-cover"
        ></Image>
      </div>
    </div>
  );
};

export default PricingStories;
