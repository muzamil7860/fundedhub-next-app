import React from "react";

function FundedNextTeam() {
  return (
    <main className="fundednextteam">
      <section className="fundednextteam__description">
        <h1 className="fundednextteam__description__title">
          Meet the Team Behind FundedNext
        </h1>
        <p className="fundednextteam__description__paragraph">
          FundedNext has its registered and operational office in the UAE.
        </p>
        <p className="fundednextteam__description__paragraphone">
          FundedNext has its registered and operational office in the UAE.
        </p>
      </section>
      <section className="fundednextteam__video">
  <div className="video-container">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="481"
      height="524"
      viewBox="0 0 681 524"
      fill="none"
      className="rotated-svg"
    >
      <path
        d="M635.365 385.576C604.025 436.692 556.628 485.684 493.863 507.923C431.097 530.162 353.382 525.275 274.38 513.889C195.818 502.475 115.97 484.56 67.8476 443.211C19.7255 401.863 3.7918 337.397 1.09959 272.457C-1.1306 207.836 9.44001 142.768 58.2381 109.273C107.015 75.4327 194.438 72.7923 268.939 54.3289C342.999 35.8928 404.555 1.26154 465.56 0.602545C527.005 -0.0837257 587.458 33.2296 625.993 76.9035C664.086 120.605 679.82 174.694 680.023 228.013C680.689 281.649 666.265 334.488 635.365 385.576Z"
        fill="white"
        stroke="rgb(177,173,255)"
        stroke-width="2"
      />
    </svg>

    <video
      className="video"
      preload="auto"
      autoPlay
      loop
      controls
    >
      <source
        src={require("../../assets/Videos/Office-Tour.mp4")}
        type="video/mp4"
        className="video"

      />
    </video>
  </div>
</section>

    </main>
  );
}

export default FundedNextTeam;
