import React from "react";
import Image from "next/image";
import CampCameraImage from "../../../../public/CampCamera.jpg";
import HomeEmbedDivs from "../../HomeComponents/HomeEmbedDivs/HomeEmbedDivs";
import DevicesImage from "../../../../public/Devices.png";
import ForeverImage from "../../../../public/Forever.png";
import BullHornsImage from "../../../../public/BullHorns.png";
import SearchImage from "../../../../public/Search.svg";
import ExposureImage from "../../../../public/Exposure.svg";
import DragImage from "../../../../public/Drag.svg";
const ContactFeatures = () => {
  return (
    <div className="">
      <div className="flex ">
        {" "}
        <div className="py-[173px] pr-[111px] flex items-start bg-black w-[610px]">
          <hr className="w-[6px] h-[144px] bg-linear-to-b from-[#5A77FF] to-[#BC7198] via-[#FFC593] " />
          <div className="ml-[106px]">
            <h3 className="font-[DM_sans] text-[40px] text-[#ffffff] font-bold">
              FEATURES
            </h3>
            <p className="font-[DM_sans] text-[15px] text-[#979797] font-normal mt-[21px]">
              We make sure all of our features are designed to be <br /> loved
              by every aspiring and even professional <br /> photograpers who
              wanted to share their stories.
            </p>
          </div>
        </div>
        <Image
          src={CampCameraImage}
          alt="CampCameraImage"
          className="overflow-hidden object-cover"
        ></Image>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 py-[160px]  gap-[30px] gap-y-[104px] px-[165px] ">
        <HomeEmbedDivs
          image={DevicesImage}
          htext="100% Responsive"
          ptext="No matter which the device you’re on, our site is fully responsive and stories look beautiful on any screen."
          hclassName=""
        />{" "}
        <HomeEmbedDivs
          image={ForeverImage}
          htext="No Photo Upload Limit"
          ptext="Our tool has no limits on uploads or bandwidth. Freely upload in bulk and share all of your stories in one go."
          hclassName="mt-[85px]"
        />{" "}
        <HomeEmbedDivs
          image={BullHornsImage}
          htext="Available to Embed"
          ptext="Embed Tweets, Facebook posts, Instagram media, Vimeo or YouTube videos, Google Maps, and more. "
          hclassName=""
        />
        <HomeEmbedDivs
          image={SearchImage}
          htext="Custom Domain"
          ptext="With Photosnap subscriptions you can host your stories on your own domain. You can also remove our branding! "
          hclassName=""
        />
        <HomeEmbedDivs
          image={ExposureImage}
          htext="Boost Your Exposure"
          ptext="Users that viewed your story or gallery can easily get notifed of new and featured stories with our built in mailing list. "
          hclassName=""
        />
        <HomeEmbedDivs
          image={DragImage}
          htext="Drag & Drop Image"
          ptext="Easily drag and drop your image and get beautiful shots everytime. No over the top tooling to add friction to creating stories. "
          hclassName=""
        />
      </div>
    </div>
  );
};

export default ContactFeatures;
