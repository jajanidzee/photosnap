import React from "react";
import Header from "../Components/Header/Header";
import PricingStories from "../Components/PricingComponents/PricingStories/PricingStories";
import PricingBusineses from "../Components/PricingComponents/PricingBusineses/PricingBusineses";

const pricingrouting = () => {
  return (
    <div>
      <Header />
      <PricingStories />
      <PricingBusineses />
    </div>
  );
};

export default pricingrouting;
