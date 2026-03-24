import React from "react";
import Header from "../Components/Header/Header";
import PricingStories from "../Components/PricingComponents/PricingStories/PricingStories";
import PricingBusineses from "../Components/PricingComponents/PricingBusineses/PricingBusineses";
import { PricingCompare } from "../Components/PricingComponents/PricingCompare/PricingCompare";
import PricingInvite from "../Components/PricingComponents/PricingInvite/PricingInvite";
import Footer from "../Components/Footer/Footer";

const pricingrouting = () => {
  return (
    <div>
      <Header />
      <PricingStories />
      <PricingBusineses />
      <PricingCompare />
      <PricingInvite />
      <Footer />
    </div>
  );
};

export default pricingrouting;
