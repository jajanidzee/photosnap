import React from "react";
import HomeReadDivs from "../../HomeComponents/HomeReadDivs/HomeReadDivs";
import bitmapMountain from "../../../../public/BitmapMountain.png";
import bitmapCityImage from "../../../../public/BitmapCity.png";
import bitmapVoyageImage from "../../../../public/BitmapVoyage.png";
import bitmapArchitecturalsImage from "../../../../public/BitmapArchitecturals.png";
import TourImage from "../../../../public/Tour.png";
import CornersImage from "../../../../public/Corners.png";
import KingOfAfricaImage from "../../../../public/KingOfAfrica.png";
import TripImage from "../../../../public/Trip.png";
import SeaImage from "../../../../public/Sea.png";
import HorseImage from "../../../../public/Horse.png";
import CameraGirlImage from "../../../../public/CameraGirl.jpg";
import WatersImage from "../../../../public/Waters.png";
import SkyImage from "../../../../public/Sky.png";
import DarkForestImage from "../../../../public/DarkForest.png";
import SomeWarpetsImage from "../../../../public/SomWarpets.png";
import DreamLandImage from "../../../../public/DreamLand.png";
const AboutWorld = () => {
  return (
    <div className="flex grid grid-cols-2 md:grid-cols-4  ">
      <HomeReadDivs
        image={bitmapMountain}
        date="April 16th 2020"
        htext="The Mountains"
        ptext="by John Appleseed"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={bitmapCityImage}
        date="April 14th 2020"
        htext="Sunset Cityscapes"
        ptext="by Benjamin Cruz"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={bitmapVoyageImage}
        date="April 11th 2020"
        htext="18 Days Voyage"
        ptext="by Alexei Borodin"
        read="READ STORY"
        imageclassname="object-right "
        divclassname=""
      />
      <HomeReadDivs
        image={bitmapArchitecturalsImage}
        date="April 9th 2020"
        htext="Architecturals"
        ptext="by Samantha Brooke"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />

      <HomeReadDivs
        image={TourImage}
        date="April 7th 2020"
        htext="World Tour 2019"
        ptext="by Timothy Wagner"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={CornersImage}
        date="April 3rd 2020"
        htext="Unforeseen Corners"
        ptext="by William Malcolmr"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={KingOfAfricaImage}
        date="March 29th 2020"
        htext="King on Africa: Part II"
        ptext="by Tim Hillenburg"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={TripImage}
        date="March 21st 2020"
        htext="The Trip to Nowhere"
        ptext="by Felicia Rourke"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={SeaImage}
        date="March 19th 2020"
        htext="Rage of The Sea"
        ptext="by Mohammed Abdul"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={HorseImage}
        date="March 16th 2020"
        htext="Running Free"
        ptext="by Michelle"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={CameraGirlImage}
        date="March 11th 2020"
        htext="Behind the Camera"
        ptext="by Lamarr Wilson"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={WatersImage}
        date="March 9th 2020"
        htext="Calm Waters"
        ptext="by Samantha Brooke"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={SkyImage}
        date="March 5th 2020"
        htext="The Milky Way"
        ptext="by Benjamin Cruz"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={DarkForestImage}
        date="March 4th 2020"
        htext="Night at The Dark Forest"
        ptext="by  Mohammed Abdul"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={SomeWarpetsImage}
        date="March 1st 2020"
        htext="Somwarpet’s Beauty"
        ptext="by Michelle"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
      <HomeReadDivs
        image={DreamLandImage}
        date="February 25th 2020"
        htext="Land of Dreams"
        ptext="by Samantha Brooke"
        read="READ STORY"
        imageclassname=""
        divclassname=""
      />
    </div>
  );
};

export default AboutWorld;
