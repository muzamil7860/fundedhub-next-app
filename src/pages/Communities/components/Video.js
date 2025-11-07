import React from "react";

function Video() {
  return (
    <section className="Video">
      <div className="communities__container__video__icon" >   
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="83"
          height="84"
          viewBox="0 0 83 84"
          fill="none"
          class="relative z-10 lg:w-20"
        >
          <g filter="url(#filter0_d_87_170)">
            <path
              d="M41.5006 61.0749C53.9682 61.0749 64.0752 50.9679 64.0752 38.5003C64.0752 26.0327 53.9682 15.9257 41.5006 15.9257C29.033 15.9257 18.926 26.0327 18.926 38.5003C18.926 50.9679 29.033 61.0749 41.5006 61.0749Z"
              fill="white"
            ></path>
            <path
              opacity="0.6"
              d="M68.0984 38.5C68.0984 53.1899 56.1899 65.0984 41.5 65.0984C26.8101 65.0984 14.9016 53.1899 14.9016 38.5C14.9016 23.8101 26.8101 11.9016 41.5 11.9016C56.1899 11.9016 68.0984 23.8101 68.0984 38.5Z"
              stroke="#E0E0E0"
              stroke-width="1.80328"
            ></path>
            <path
              d="M38.8115 31.6875L50.2758 38.3064C51.0895 38.7762 51.0895 39.9507 50.2758 40.4205L38.8115 47.0394C37.9978 47.5092 36.9807 46.9219 36.9807 45.9824V32.7446C36.9807 31.805 37.9979 31.2177 38.8115 31.6875Z"
              fill="#5B5B5B"
            ></path>
            <path
              d="M36.9808 39.4178V45.9828C36.9808 46.9224 37.9979 47.5096 38.8116 47.0398L50.2758 40.4209C50.6649 40.1962 50.8658 39.8106 50.8828 39.4178H36.9808Z"
              fill="black"
            ></path>
          </g>
          <defs>
            <filter
              id="filter0_d_87_170"
              x="0.0447741"
              y="0.328357"
              width="82.9105"
              height="82.9105"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix"></feFlood>
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              ></feColorMatrix>
              <feOffset dy="3.28358"></feOffset>
              <feGaussianBlur stdDeviation="6.97761"></feGaussianBlur>
              <feComposite in2="hardAlpha" operator="out"></feComposite>
              <feColorMatrix
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
              ></feColorMatrix>
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_87_170"
              ></feBlend>
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_87_170"
                result="shape"
              ></feBlend>
            </filter>
          </defs>
        </svg>
      </div>
      <img
        src={require("../../../assets/Images/brand-promise-hero-card.png")}
      />
    </section>
  );
}
export default Video;
