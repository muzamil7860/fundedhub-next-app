import React from "react";
import { Button } from "@mui/material";
import Cards from "./components/Cards";

function Challenge() {
  return (
    <main className="challenge">
      <div className="challenge__description">
        <h1 className="challenge__description__title">
          <span style={{ color: "rgb(99 91 255)" }}>Funded</span>Next{" "}
          <span style={{ color: "rgb(15 11 74)" }}>Challenge Types</span>
        </h1>
        <p className="challenge__description__paragraph">
          We recommend you to go through all the models and pick a package that
          suits your trading style.
        </p>
      </div>
      <div className="challenge__buttonbox">
        <Button className="challenge__buttonbox__button">
          Compare Our Challenge
        </Button>
      </div>
      <Cards/>
    </main>
  );
}

export default Challenge;
