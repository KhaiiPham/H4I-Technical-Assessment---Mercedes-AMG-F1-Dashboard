import React from "react";
import Background from "./components/Background";
import Hero from "./components/Hero";
import RaceSchedule from "./components/RaceSchedule";
import LapTimes from "./components/LapTimes";

export default function App() {
  return(
    <div className="background">
      <Background/>
      <Hero/>
      <RaceSchedule/>
      <LapTimes/>
    </div>
  )
}