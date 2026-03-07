import React from "react";
import Header from "../Components/Header/Header";
import HomeCreate from "../Components/HomeComponents/HomeCreate/HomeCreate";
import HomeStories from "../Components/HomeComponents/HomeStories/HomeStories";
import HomeDesign from "../Components/HomeComponents/HomeDesign/HomeDesign";
import HomeRead from "../Components/HomeComponents/HomeRead/HomeRead";

const Homee = () => {
  return (
    <div className="max-w-[1440px] m-auto">
      <Header />
      <HomeCreate />
      <HomeStories />
      <HomeDesign />
      <HomeRead />
    </div>
  );
};

export default Homee;
