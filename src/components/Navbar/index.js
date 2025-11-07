import { Button } from "@mui/material";
import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import Svg from "./components/Svg";
import Drawer from "./components/Drawer";
function Navbar() {
  return (
    <nav className="navbar" id="navbar">
      <section className="navbar__orderList" id="navbar__orderList">
        <div className="navbar__orderList__rightnavbar">
          <a className="navbar__orderList__home">
            <Svg/>
          </a>
        </div>
        <section className="navbar__orderList__leftnavbar">
          <a className="navbar__orderList__projects">Home</a>
          <a className="navbar__orderList__team">Models</a>{" "}
          <a className="navbar__orderList__testimonial">FAQ</a>
          <a className="navbar__orderList__contact">Be a Partner</a>
          <a className="navbar__orderList__contact">More</a>
          <Button className="navbar__orderList__clientButton">
            Client Area
          </Button>
          <Button className="navbar__orderList__dashboardbutton">
            Free Dashboard
          </Button>
        </section>
        <aside className="navbar__orderList__nationaility">
          <span className="navbar__orderList__nationaility__image">
            <img src={require("../../assets/Images/Union_Jack,_1x1.svg.png")} />
          </span>
          <span className="navbar__orderList__nationaility__title">
            <h5>EN</h5>
          </span>
          <span className="navbar__orderList__nationaility__icon">
            <ArrowForwardIosIcon
              fontSize="small"
              sx={{ fontSize: "15px", marginTop: ".3rem" }}
            />
          </span>
          <section>
            <Drawer/>
          </section>
        </aside>
      </section>
    </nav>
  );
}

export default Navbar;
