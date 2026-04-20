import React from "react";
import logo from "../assets/logo.png";
export default function Hero() {
    return(
        <div className="Hero">
            {/* <img src={logo} alt="Mercedes Logo" className="logo"/> */}
            <h1 className="slogan">Every Dream Needs a Team</h1>
            <p className="description">Your ultimate hub for Mercedes-AMG Petronas F1 data — explore race schedules across seasons and analyze lap time battles between George Russell and Kimi Antonelli.</p>
        </div>
    )
}