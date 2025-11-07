import React from "react";
import AllFund from "./components/AllFunds";
import Feautured from "./components/Feautured";

function Fund() {
  return (
    <main className="fund">
      <a className="fund__link" href="https://www.tradingview.com/">
        Track all markets on TradingView
      </a>
      <section className="fund__container">
        <section className="fund__container__allfund">
          <AllFund />
        </section>
        <section className="fund__container__feautured">
          <Feautured />
        </section>
      </section>
    </main>
  );
}
export default Fund;
