import React from "react";
import Description from "./components/Description";

function Partner() {
  return (
    <main className="partner">
      <h1 className="partner__title">
        See Why We Are the Right Partner for You
      </h1>
      <p className="partner__paragraph">
        FundedNext aims to be the best partner for you. That is why we have
        carefully thought of each and every aspect
      </p>
      <p className="partner__paragraphtwo">
        of a trader’s journey with FundedNext. Here are a few points which set
        us apart.
      </p>
      <section className="partner__description" >
        <Description />
      </section>
    </main>
  );
}
export default Partner;
