import AppalachiaImg from "../../../../public/Appalachia.png";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
const AboutApalachia = () => {
  return (
    <div className="relative">
      <Image
        src={AppalachiaImg}
        alt="AppalachiaImg"
        className="overflow-hidden object-cover object-center"
      ></Image>
      <div className="absolute left-[32px] md:left-[112px] top-[122px] bottom-[3px]">
        <p className="font-[DM_Sans] text-[12px] text-[#FFFFFF] font-bold mb-[24px] tracking-[2px]">
          LAST MONTH’S FEATURED STORY
        </p>
        <h3 className="font-[DM_Sans] text-[40px] text-[#FFFFFF] font-bold mb-[64px] leading-[48px]">
          HAZY FULL MOON <br /> OF APPALACHIA
        </h3>
        <p className="font-[DM_Sans] text-[13px] text-[#979797] font-normal mb-[24px]">
          March 2nd 2020 by John Appleseed
        </p>
        <p className="font-[DM_Sans] text-[15px] text-[#979797] font-normal mb-[26px]">
          The dissected plateau area, while not actually made up <br /> of
          geological mountains, is popularly called "mountains," <br />{" "}
          especially in eastern Kentucky and West Virginia, and <br /> while the
          ridges are not high, the terrain is extremely <br /> rugged.
        </p>
        <div className="flex items-center gap-[16px]">
          {" "}
          <h4 className="font-[DM_Sans] text-[12px] text-[#FFFFFF] font-bold hover:underline cursor-pointer ">
            READ THE STORY
          </h4>
          <FaArrowRightLong className="text-[#FFFFFF]" />
        </div>
      </div>
    </div>
  );
};

export default AboutApalachia;
