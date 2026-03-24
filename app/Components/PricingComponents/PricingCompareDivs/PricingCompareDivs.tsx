import React from "react";
type pricingprops = {
  ptext: string;
  basicp: any;
  prop: any;
  businessp: any;
  hrstyle: any;
  ulstyle: any;
};
const PricingCompareDivs = ({
  ptext,
  basicp,
  prop,
  businessp,
  hrstyle,
  ulstyle,
}: pricingprops) => {
  return (
    <>
      <div className="max-w-182.75 w-[100%] flex items-center justify-between">
        <h2 className="font-[DM_sans] text-[12px] text-[#000000] font-bold tracking-[3px] pl-6 ">
          {ptext}
        </h2>
        <ul
          className={`  ${ulstyle} font-[DM_sans] text-[12px] text-[#000000] font-bold flex items-center gap-[80px] tracking-[3px] pr-15.5  `}
        >
          <li>{basicp}</li>
          <li>{prop}</li>
          <li>{businessp}</li>
        </ul>
      </div>
      <hr
        className={` ${hrstyle} max-w-[731px] w-[100%] h-[1px] text-[#D8D8D8] mt-[23px] mb-[23px]`}
      />
    </>
  );
};

export default PricingCompareDivs;
