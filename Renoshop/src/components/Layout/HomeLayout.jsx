import React, { useState } from "react";
import NavBar from "../NavBar";
import Hero from "../Hero";
import BestSeller from "../BestSeller";
import OfferZone from "../OfferZone";
import FeaturedProducts from "../FeaturedProducts";
import Footer from "../Footer";

const HomeLayout = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div>
      <NavBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Hero />

      <BestSeller />

      <OfferZone />

      <FeaturedProducts
        searchTerm={searchTerm}
      />

      <Footer />
    </div>
  );
};

export default HomeLayout;