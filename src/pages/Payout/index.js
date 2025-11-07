import { Button } from "@mui/material";
import React from "react";

function Payout() {
  return (
    <main className="payout">
      <section className="payout__box">
        <div className="payout__box__container">
          <div className="payout__box__container__description">
            <h1 className="payout__box__container__description__title">
              Guaranteed Payouts!
            </h1>
            <h1 className="payout__box__container__description__title__second">
              Get Paid in 24 Hours or We Pay
            </h1>
            <p className="payout__box__container__description__paragraph">
              At FundedNext, earn with the confidence that your payout is
              secure. Regardless of the outcome, once you're payout eligible, we
              honor your achievement. We respect your trading talent and promise
              to honor your achievements swiftly. With our 24-Hour Payout
              Guarantee, your payout will be disbursed within 24 hours of your
              request. And if we ever miss the mark, we'll top up your payout
              with an extra $1000 as our commitment to you.
            </p>
            <Button className="payout__box__container__description__button">
              Learn More
            </Button>
          </div>
          <section className="payout__box__container__image">
            <img src={require("../../assets/Images/brand-img.png")} />
          </section>
        </div>
      </section>
    </main>
  );
}
export default Payout;
