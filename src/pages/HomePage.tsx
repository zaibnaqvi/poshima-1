import React from "react";
import HeroSection from "../components/home/HeroSection";
import FeaturedMenu from "../components/home/FeaturedMenu";
import WhyChooseUs from "../components/home/WhyChooseUs";
import SpecialOffers from "../components/home/SpecialOffers";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";
import { Helmet } from "react-helmet-async";

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Poshima Fast Food | Taste the Extraordinary</title>
        <meta name="description" content="Premium fast food crafted with passion. Fresh ingredients, bold flavors, unforgettable experience." />
      </Helmet>
      <HeroSection />
      <FeaturedMenu />
      <WhyChooseUs />
      <SpecialOffers />
      <Testimonials />
      <Newsletter />
    </>
  );
}
