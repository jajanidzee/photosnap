import React from "react";
import HomeReadDivs from "../HomeReadDivs/HomeReadDivs";
import bitmapMountain from "../../../../public/BitmapMountain.png";
import bitmapCityImg from "../../../../public/BitmapCity.png";
import bitmapVoyageImg from "../../../../public/BitmapVoyage.png";
import bitmapArchitecturalsImg from "../../../../public/BitmapArchitecturals.png";
const HomeRead = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4">
      <HomeReadDivs
        image={bitmapMountain}
        date=""
        htext="The Mountains"
        ptext="by John Appleseed"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={bitmapCityImg}
        date=""
        htext="Sunset Cityscapes"
        ptext="by Benjamin Cruz"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={bitmapVoyageImg}
        date=""
        htext="18 Days Voyage"
        ptext="by Alexei Borodin"
        read="READ STORY"
        imageclassname="object-right "
        divclassname=""
      />
      <HomeReadDivs
        image={bitmapArchitecturalsImg}
        date=""
        htext="Architecturals"
        ptext="by Samantha Brooke"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
    </div>
  );
};

export default HomeRead;
