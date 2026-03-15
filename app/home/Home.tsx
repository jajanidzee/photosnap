import React from "react";
import Header from "../Components/Header/Header";
import HomeCreate from "../Components/HomeComponents/HomeCreate/HomeCreate";
import HomeStories from "../Components/HomeComponents/HomeStories/HomeStories";
import HomeDesign from "../Components/HomeComponents/HomeDesign/HomeDesign";
import HomeRead from "../Components/HomeComponents/HomeRead/HomeRead";
import HomeEmbed from "../Components/HomeComponents/HomeEmbed/HomeEmbed";
import Footer from "../Components/Footer/Footer";

const Homee = () => {
  return (
    <div className="max-w-[1440px] m-auto">
      <Header />
      <HomeCreate />
      <HomeStories />
      <HomeDesign />
      <HomeRead />
      <HomeEmbed />
      <Footer />
    </div>
  );
};

export default Homee;
