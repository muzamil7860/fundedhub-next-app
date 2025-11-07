import { Button } from "@mui/material";
import React from "react";

function StellarTab() {
  return (
    <main className="fundednextchallenge__tab__stellarTab">
      <h1 className="fundednextchallenge__tab__stellarTab__title">
        Select Your Preference
      </h1>
      <section className="fundednextchallenge__tab__stellarTab__box">
        <div className="fundednextchallenge__tab__stellarTab__box__section">
          <div className="fundednextchallenge__tab__stellarTab__box__section__swapaccount">
            <div className="fundednextchallenge__tab__stellarTab__box__section__swapaccount__swap">
              <Button className="fundednextchallenge__tab__stellarTab__box__section__swapaccount__swap__button">
                Swap Account
              </Button>
            </div>
            <div className="fundednextchallenge__tab__stellarTab__box__section__swapaccount__freeaccount">
              <Button className="fundednextchallenge__tab__stellarTab__box__section__swapaccount__freeaccount__button">
                Swap Free Account
              </Button>
            </div>
          </div>
          <div className="fundednextchallenge__tab__stellarTab__box__section__border"></div>
          <div className="fundednextchallenge__tab__stellarTab__box__section__swapaccount">
            <div className="fundednextchallenge__tab__stellarTab__box__section__swapaccount__swap">
              <Button className="fundednextchallenge__tab__stellarTab__box__section__swapaccount__swap__button">
                Swap Account
              </Button>
            </div>
            <div className="fundednextchallenge__tab__stellarTab__box__section__swapaccount__freeaccount">
              <Button className="fundednextchallenge__tab__stellarTab__box__section__swapaccount__freeaccount__button">
                Swap Free Account
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
export default StellarTab;
