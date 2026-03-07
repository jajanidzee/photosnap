import React from "react";
import HomeReadDivs from "../HomeReadDivs/HomeReadDivs";
import bitmapMountain from "../../../../public/BitmapMountain.png";
import bitmapCityImg from "../../../../public/BitmapCity.png";
import bitmapVoyageImg from "../../../../public/BitmapVoyage.png";
import bitmapArchitecturalsImg from "../../../../public/BitmapArchitecturals.png";
const HomeRead = () => {
  return (
    <div className="flex">
      <HomeReadDivs
        image={bitmapMountain}
        htext="The Mountains"
        ptext="by John Appleseed"
        read="READ STORY"
      />
      <HomeReadDivs
        image={bitmapCityImg}
        htext="Sunset Cityscapes"
        ptext="by Benjamin Cruz"
        read="READ STORY"
      />
      <HomeReadDivs
        image={bitmapVoyageImg}
        htext="18 Days Voyage"
        ptext="by Alexei Borodin"
        read="READ STORY"
      />
      <HomeReadDivs
        image={bitmapArchitecturalsImg}
        htext="Architecturals"
        ptext="by Samantha Brooke"
        read="READ STORY"
      />
    </div>
  );
};

export default HomeRead;
