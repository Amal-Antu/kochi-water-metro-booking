import React from "react";
import HeroSection from "./home/Herosection";
import { AboutSection } from "./home/About";
import PopularRoutes from "./home/PopularRoutes";
import { RouteMap } from "./home/Routes";

function Home() {
 
    return (
    <div>
      <main>
        <HeroSection />
        <AboutSection />
        <PopularRoutes />
        <RouteMap />
      </main>
    </div>
  );
}

export default Home;
