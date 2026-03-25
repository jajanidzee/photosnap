import React from "react";
import HomeEmbedDivs from "../HomeEmbedDivs/HomeEmbedDivs";
import DevicesImage from "../../../../public/Devices.png";
import ForeverImage from "../../../../public/Forever.png";
import BullHornsImage from "../../../../public/BullHorns.png";
const HomeEmbed = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] py-[120px] px-[px] md:px-[165px] items-center">
      <HomeEmbedDivs
        image={DevicesImage}
        htext="100% Responsive"
        ptext="No matter which the device you’re on, our site is fully responsive and stories look beautiful on any screen."
        hclassName=""
      />
      <HomeEmbedDivs
        image={ForeverImage}
        htext="No Photo Upload Limit"
        ptext="Our tool has no limits on uploads or bandwidth. Freely upload in bulk and share all of your stories in one go."
        hclassName="mt-[85px]"
      />
      <HomeEmbedDivs
        image={BullHornsImage}
        htext="Available to Embed"
        ptext="Embed Tweets, Facebook posts, Instagram media, Vimeo or YouTube videos, Google Maps, and more. "
        hclassName=""
      />
    </div>
  );
};

export default HomeEmbed;
