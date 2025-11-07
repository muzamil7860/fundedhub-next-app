import React from "react";
import { Button } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
function Profit() {
  return (
    <section className="communities__container__profit__container">
      <span className="communities__container__profit__container__title">
        Our Fund, Your Profit
      </span>
      <div className="communities__container__profit__container__fundingTitle">
        Funding Promising Traders Worldwide
      </div>
      <div className="communities__container__profit__container__paragraph">
        Maximize Your Trading Success with FundedNext: Trade up to $300,000 on a
        FundedNext Account and earn up to 95% of the profits.
      </div>
      <div className="communities__container__profit__container__buttonbox">
        <Button className="communities__container__profit__container__buttonbox__challengebutton">
          Start Challenge
        </Button>
        <Button className="communities__container__profit__container__buttonbox__discordbutton">
          <img src={require("../../../assets/Images/icons8-discord-48.png")} />
          Join Our Discord
        </Button>
      </div>
      <span className="communities__container__profit__container__communitytitle">
        <p>Join Our Community</p>
      </span>
      <div className="communities__container__profit__container__icon">
        <div className="communities__container__profit__container__icon__facebook">
          <FacebookIcon sx={{ color: "white" }} fontSize="large" />
        </div>
        <div className="communities__container__profit__container__icon__twitter">
          <TwitterIcon sx={{ color: "white" }} fontSize="large" />
        </div>
        <div className="communities__container__profit__container__icon__instagram">
          <InstagramIcon sx={{ color: "white" }} fontSize="large" />
        </div>
        <div className="communities__container__profit__container__icon__youtube">
          <YouTubeIcon sx={{ color: "white" }} fontSize="large" />
        </div>
      </div>
    </section>
  );
}
export default Profit;
