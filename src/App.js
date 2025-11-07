import Navbar from "./components/Navbar";
import Communities from "./pages/Communities";
import "./App.css";
import Trading from "./pages/Trading";
import Fund from "./pages/Funds";
import Properties from "./pages/Properties";
import Carousal from "./pages/Carousal";
import Challenge from "./pages/Challenge";
import FundedNextChallenge from "./pages/FundedNextChallenge";
import Payout from "./pages/Payout";
import FundedNextTable from "./pages/FundedNextTable";
import Login from "./pages/Login";
import WorldSupport from "./pages/WorldSupport";
import FundedNextTeam from "./pages/FundedNextTeam";
import GlobalCommunity from "./pages/GlobalCommunity";
import Footer from "./components/Footer";
// import Partner from "./pages/Partner";
function App() {
  return (
    <main className="App">
      <Navbar />
      <Communities />
      <Trading />
      <Fund />
      <Properties />
      {/* <Carousal/> */}
      <Challenge />
      <FundedNextChallenge />
      <Payout />
      <FundedNextTable />
      <Login />
      {/* <Partner/> */}
      <WorldSupport />
      {/* <FundedNextTeam/> */}
      <GlobalCommunity />
      <Footer/>
    </main>
  );
}

export default App;
