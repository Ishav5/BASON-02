import React from "react";
import Navbar from './components/Navbar'
import { Hero } from "./components/Hero";
import { WhyChooseBason } from "./components/WhyChooseBason";
import { Overview_Feature } from "./components/Overview_Feature";
import { Prising_Plans } from "./components/Prising_Plans";
import { Calltoaction } from "./components/Calltoaction";
import { Basic_Plus_Modules } from "./components/Basic_Plus_Modules";
import { Footer } from "./components/Footer";
import { Customers_Love } from "./components/Customers_Love";
import Question from "./components/Question";

export default function HomePage() {
  return (
    <div className="bg-[#dfe5ef] min-h-screen">

      <Navbar />

      <Hero />

      <WhyChooseBason />

      <Overview_Feature />

      <Prising_Plans />

      <Calltoaction />

      <Basic_Plus_Modules />

      <Customers_Love />

      <Question />
      
     <Footer />

    </div>
  );
}