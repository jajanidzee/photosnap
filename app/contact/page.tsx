import React from "react";
import Header from "../Components/Header/Header";
import ContactFeatures from "../Components/ContactComponents/ContactFeatures/ContactFeatures";
import ContactInvite from "../Components/ContactComponents/ContactInvite/ContactInvite";
import Footer from "../Components/Footer/Footer";

const contactRouting = () => {
  return (
    <div>
      <Header />
      <ContactFeatures />
      <ContactInvite />
      <Footer />
    </div>
  );
};

export default contactRouting;
