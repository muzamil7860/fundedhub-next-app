import React from "react";

function AllFund() {
  return (
    <section className="fund__container__allfund__section">
      <h1 className="fund__container__allfund__section__title">
        Our Funds, Traders'{" "}
        <span style={{ color: "rgb(92,103,255)", marginLeft: ".6rem" }}>
          {" "}
          Accomplishments!
        </span>
      </h1>
      <section className="fund__container__allfund__section__container">
        <div className="fund__container__allfund__section__container__box">
          <span className="fund__container__allfund__section__container__box__number">
            195+
          </span>
          <h4 className="fund__container__allfund__section__container__box__title">
            Countries Covered
          </h4>
        </div>
        <div className="fund__container__allfund__section__container__box">
          <span className="fund__container__allfund__section__container__box__number">
            $51M+
          </span>
          <h4 className="fund__container__allfund__section__container__box__title">
            Total Payout
          </h4>
        </div>
        <div className="fund__container__allfund__section__container__box">
          <span className="fund__container__allfund__section__container__box__number">
            5 hrs
          </span>
          <h4 className="fund__container__allfund__section__container__box__title">
            Avg. Payout Time
          </h4>
        </div>
        <div className="fund__container__allfund__section__container__box">
          <span className="fund__container__allfund__section__container__box__number">
            51K+
          </span>
          <h4 className="fund__container__allfund__section__container__box__title">
            Funded Traders
          </h4>
        </div>
      </section>
    </section>
  );
}
export default AllFund;
