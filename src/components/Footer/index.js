import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
function Footer() {
  return (
    <section className="footer">
      <section className="footer__container">
        <section className="footer__contact">
          <div className="footer__contact__image">
            <img src={require("../../assets/Images/logo-footer.png")} />
          </div>
          <h2 className="footer__contact__title">Contacts</h2>
          <div className="footer__contact__fundednextlink">
            <a>support@fundednext.com</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Live Chat</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Messenger</a>
          </div>
          <h2 className="footer__contact__follow">Follow Us On</h2>
          <div className="communities__container__profit__container__icon">
            <div className="communities__container__profit__container__icon__facebook">
              <FacebookIcon sx={{ color: "white" }} fontSize="large" />
            </div>
            <div className="communities__container__profit__container__icon__twitter">
              <TwitterIcon sx={{ color: "white" }} fontSize="large" />
            </div>
            <div className="communities__container__profit__container__icon__instagram">
              <InstagramIcon sx={{ color: "white" }} fontSize="large" />
            </div>
            <div className="communities__container__profit__container__icon__youtube">
              <YouTubeIcon sx={{ color: "white" }} fontSize="large" />
            </div>
          </div>
        </section>
        <section className="footer__link">
          <h2 className="footer__contact__title">Important Links</h2>
          <div className="footer__contact__fundednextlink">
            <a>FAQ</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Affiliate Partner</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Payment Partner</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Terms of Service</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Privacy Policy</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Cookie Policy</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Risk Disclosure</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>AML Policy</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Contact Us</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Server Status</a>
          </div>
        </section>
        <section className="footer__link">
          <h2 className="footer__contact__title">Models</h2>
          <div className="footer__contact__fundednextlink">
            <a>Express Model</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Evaluation Model</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Stellar Challenge</a>
            <h2 className="footer__contact__title">Community</h2>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Official Discord Community</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Official Facebook Community</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Official Telegram Community</a>
          </div>
        </section>
        <section className="footer__link">
          <h2 className="footer__contact__title">Education</h2>
          <div className="footer__contact__fundednextlink">
            <a>Economic Calendar</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Proprietary Trading Firm</a>
          </div>
          <div className="footer__contact__fundednextlink">
            <a>Blog</a>
          </div>
        </section>
      </section>
      <div className="footer__paragraph">
        <p>
          The information on the Website is provided solely for analysis
          purposes only and should not be construed as financial, investment,
          tax, or other advice. Nothing on the Website or in our Services
          represents a solicitation, advice, endorsement, or offer to purchase
          or sell stocks or other financial instruments by FundedNext, its
          agents, employees, contractors, or any connected entities. You are
          solely responsible for assessing the benefits and risks associated
          with the use of any information or other content on the Website. All
          investments include substantial risk, and an individual's investment
          decisions are solely his/her obligation. All information on the
          Website is provided “as is”, with no guarantee of completeness,
          accuracy, timeliness, or of the results obtained from the use of this
          information, and without warranty of any kind, express or implied.
          FundedNext, or its partners, employees, or agents, shall in no way be
          responsible to you or anyone else for any decision made or action
          taken in reliance on the information on the Website, or for any
          consequential, special, or similar damages, even if warned of the
          potential of such damages. Purchases should not be regarded as
          deposits. All program charges are utilized for working expenses
          including, however not restricted to, staff, innovation, and other
          business-related costs.
        </p>
      </div>
      <div className="footer__paragraphone">
        <p>
          FundedNext offers a demo trading environment, including Challenges and
          Signal Provider Agreements, with all trading activities and assets
          being entirely virtual. Our content, aimed at educational purposes,
          should not be considered financial advice. Participation in our
          programs is voluntary, with fees covering operational costs, and
          should not be viewed as investments. Residents of Bangladesh, North
          Korea, and Syria are not able to access FundedNext's platform.
          FundedNext does not act as a broker or custodian and offers no advice
          or solicitation for trading or investment products. Past performance
          in our simulations is not indicative of future results. Users should
          be aware of the risks involved in trading and consult an independent
          financial advisor if needed.
        </p>
      </div>

      <div className="footer__paragraphone">
        <p>
          FundedNext LTD is an officially registered and licensed International
          Business Company (IBC), Registration number: HY01023052, and License
          Number: T2023403, with our registered office located at Bonovo Road,
          Fomboni, on the Island of Mohéli, Union of the Comoros. Our Cyprus
          office location is: ​​Pittalou 26, Laiki Leukothea, 3118, Agia
          Flakseos, Limassol, Cyprus. Corporate landline number: +35725255160
        </p>
      </div>
      <h2 className="footer__lasttitle" >2023 © Copyright Owned by GrowthNext F.Z.C</h2>
    </section>
  );
}
export default Footer;
