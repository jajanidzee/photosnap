import { StaticImageData } from "next/image";
import React from "react";
import Image from "next/image";
type SiteProps = {
  links: StaticImageData;
};
const HomeSiteDivs = ({ links }: SiteProps) => {
  return (
    <div>
      <Image
        className="hover:w-[30px] cursor-pointer"
        src={links}
        alt="linksImage"
      ></Image>
    </div>
  );
};

export default HomeSiteDivs;
