import React from "react";
import Video from "./components/Video";
import Description from "./components/Description";
function Properties() {
  return (
    <main className="properties">
      <h1 className="properties__title">
        What Makes FundedNext Different?
      </h1>
      <section className="properties__container">
        <section className="properties__container__video">
          <Video />
        </section>
        <section className="properties__container__description">
          <Description />
        </section>
      </section>
    </main>
  );
}
export default Properties;
