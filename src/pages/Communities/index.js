import React from "react";
import Profit from "./components/Profit";
import Video from "./components/Video"
function Communities() {
  return (
    <main className="communities">
        <section className="communities__container" >
            <section className="communities__container__profit">
                <Profit/>
            </section>
            <section className="communities__container__video"><Video/></section>
        </section>
    </main>
  );
}
export default Communities;
