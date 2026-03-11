import { StaticImageData } from "next/image";
import React from "react";
import Image from "next/image";
type SiteProps = {
  links: StaticImageData;
};
const HomeSiteDivs = ({ links }: SiteProps) => {
  return (
    <div>
      <Image src={links} alt="linksImage"></Image>
    </div>
  );
};

export default HomeSiteDivs;
