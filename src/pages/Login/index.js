import React from "react";
import Input from "./components/Input";

function Login() {
  return (
    <main className="login">
      <section className="login__box">
        <aside className="login__box__container">
          <section className="login__box__container__description">
            <h1 className="login__box__container__description__title">
              Check Our{" "}
              <span style={{ color: "rgb(99 91 255)" }}>
                Competitive Spreads
              </span>
            </h1>
            <div className="login__box__container__description__paragraph">
              <p>
                Login to MT4/MT5 with these credentials to check out our raw
                spreads across different instruments. Guaranteed best prop
                trading conditions with raw spreads and minimal slippage on
                execution.
              </p>
            </div>
            <section className="login__box__container__description__box">
              <div className="login__box__container__description__box__container">
                <div className="login__box__container__description__box__container__platformfour">
                  <h3>
                    Platform <span style={{ color: "rgb(241 133 60)" }}>4</span>
                  </h3>
                </div>
                <div className="login__box__container__description__box__container__platformfive">
                  <h3>
                    Platform <span style={{ color: "rgb(241 133 60)" }}>5</span>
                  </h3>
                </div>
              </div>
            </section>
          </section>
          <section>
            <Input />
          </section>
        </aside>
      </section>
    </main>
  );
}
export default Login;
