import React from "react";
import FundednextTable from "./components/FundendnextTable";

function FundedNextTable() {
  return (
    <main className="fundednexttable">
      <div className="fundednexttable__image">
        <img src={require("../../assets/Images/funded-next-brand-logo.png")} />
      </div>
      <h1 className="fundednexttable__title">
        Why Choose <span style={{ color: "rgb(99 91 255)" }}>Funded</span>Next
      </h1>
      <p className="fundednexttable__paragraph">
        Explore the features that make FundedNext stand out.
      </p>
      <section className="fundednexttable__table">
        <FundednextTable/>
      </section>
    </main>
  );
}
export default FundedNextTable;
