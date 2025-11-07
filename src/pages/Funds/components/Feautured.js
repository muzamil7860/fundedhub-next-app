import React from "react";

function Feautured() {
  return (
    <section className="fund__container__feautured__section">
      <div className="fund__container__feautured__section__title">
        <h1>We are featured in</h1>
      </div>
      <div className="fund__container__feautured__section__border"></div>
      <div className="fund__container__feautured__section__imagelinks">
        <div className="fund__container__feautured__section__imagelinks__container">
          <a>
            <img src={require("../../../assets/Images/Bloomberg.png")} />
          </a>
          <a>
            <img src={require("../../../assets/Images/Benzinga.png")} />
          </a>
          <a>
            <img src={require("../../../assets/Images/D_journal.png")} />
          </a>
          <a>
          <img src={require("../../../assets/Images/D_journal.png")} />

          </a>
          <a>
            <img src={require("../../../assets/Images/StreetInsider.png")} />
          </a>
          <a>
            <img src={require("../../../assets/Images/Yahoo-finance.png")} />
          </a>
          <a>
            <img src={require("../../../assets/Images/WHIG.png")} />
          </a>
          <a>
          <img src={require("../../../assets/Images/D_journal.png")} />
          </a>
        </div>
        {/* <div className="fund__container__feautured__section__imagelinks__containertwo">
          <a>
            <img src={require("../../../assets/Images/StreetInsider.png")} />
          </a>
          <a>
            <img src={require("../../../assets/Images/Yahoo-finance.png")} />
          </a>
          <a>
            <img src={require("../../../assets/Images/WHIG.png")} />
          </a>
          <a>
            <img
              src={require("../../../assets/Images/yahoo-news.png")}
              className="fund__container__feautured__section__imagelinks__container__nasdaq"
            />
          </a>
        </div> */}
      </div>
    </section>
  );
}
export default Feautured;
