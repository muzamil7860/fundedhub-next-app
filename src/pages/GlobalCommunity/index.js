import { Button } from "@mui/material";
import React from "react";
function GlobalCommunity() {
  return (
    <main className="globalcommunity">
      <section className="globalcommunity__box">
        <div>
          <h1 className="globalcommunity__box__title">
            Join the Global Community for the Traders,by the Traders
          </h1>
        </div>
        <div>
        </div>
        <div className="globalcommunity__box__paragraph">
        <p>
        Get all the exclusive trading resources, economic news updates &
          fundamentals, listen to best trading podcasts and share what you are up to outside of trading. You
          can hang around with other like-minded traders and truly build a connection. Come and start
          a conversation!
        </p>
      </div>
        <section className="globalcommunity__box__buttonbox" >
          <div className="globalcommunity__box__buttonbox__discord" >
            <Button className="globalcommunity__box__buttonbox__discord__button" >Join DisCord Community</Button>
          </div>
          <div className="globalcommunity__box__buttonbox__facebook" >
            <Button  className="globalcommunity__box__buttonbox__facebook__button"  >Join Facebook Community</Button>
          </div>
        </section>
      </section>
    </main>
  );
}
export default GlobalCommunity;
