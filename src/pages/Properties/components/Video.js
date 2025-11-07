import React from "react";
function Video() {
  return (
    <section className="properties__container__video__section">
      <video preload="auto" autoPlay loop controls   >
        <source
          src={require("../../../assets/Videos/USP_Video.mp4")}
          type="video/mp4"
        />
      </video>
    </section>
  );
}
export default Video;
