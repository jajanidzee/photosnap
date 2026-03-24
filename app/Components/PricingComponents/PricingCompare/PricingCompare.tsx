import React from "react";
import PricingCompareDivs from "../PricingCompareDivs/PricingCompareDivs";
import bitmapMountain from "../../../../public/BitmapMountain.png";
import { FaCheck } from "react-icons/fa";
export const PricingCompare = () => {
  return (
    <div className="mt-[160px] flex flex-col items-center mb-[160px] ">
      <h2 className="font-[DM_sans] text-[40px] text-[#000000] font-bold text-center tracking-[4px] mb-[56px]">
        COMPARE
      </h2>
      <PricingCompareDivs
        ptext="THE FEATURES"
        basicp="BASIC"
        prop="PRO"
        businessp="BUSINESS"
        ulstyle="pr-[24px]  "
        hrstyle="text-black "
      />
      <PricingCompareDivs
        ptext="UNLIMITED STORY POSTING"
        basicp={<FaCheck />}
        prop={<FaCheck />}
        businessp={<FaCheck />}
        ulstyle="gap-[120px]"
        hrstyle=""
      />
      <PricingCompareDivs
        ptext="UNLIMITED PHOTO UPLOAD"
        basicp={<FaCheck />}
        prop={<FaCheck />}
        businessp={<FaCheck />}
        ulstyle="gap-[120px]"
        hrstyle=""
      />
      <PricingCompareDivs
        ptext="EMBEDDING CUSTOM CONTENT"
        basicp=""
        prop={<FaCheck />}
        businessp={<FaCheck />}
        ulstyle="gap-[120px]"
        hrstyle=""
      />
      <PricingCompareDivs
        ptext="CUSTOMIZE METADATA"
        basicp=""
        prop={<FaCheck />}
        businessp={<FaCheck />}
        ulstyle="gap-[120px]"
        hrstyle=""
      />
      <PricingCompareDivs
        ptext="ADVANCED METRICS"
        basicp=""
        prop=""
        businessp={<FaCheck />}
        ulstyle=""
        hrstyle=""
      />
      <PricingCompareDivs
        ptext="PHOTO DOWNLOADS"
        basicp=""
        prop=""
        businessp={<FaCheck />}
        ulstyle=""
        hrstyle=""
      />
      <PricingCompareDivs
        ptext="SEARCH ENGINE INDEXING"
        basicp=""
        prop=""
        businessp={<FaCheck />}
        ulstyle=""
        hrstyle=""
      />
      <PricingCompareDivs
        ptext="CUSTOM ANALYTICS"
        basicp=""
        prop=""
        businessp={<FaCheck />}
        ulstyle=""
        hrstyle=""
      />
    </div>
  );
};
