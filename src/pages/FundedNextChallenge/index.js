import React from "react";
import ChallengeTabs from "./components/ChallengeTabs/index";
import ChallengeTable from "./components/ChallengeTable";
import { styled } from "@mui/material/styles";
import FormGroup from "@mui/material/FormGroup";
import Switch from "@mui/material/Switch";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 56,
  height: 27,
  padding: 0,
  display: "flex",
  "&:active": {
    "& .MuiSwitch-thumb": {
      width: 15,
    },
    "& .MuiSwitch-switchBase.Mui-checked": {
      transform: "translateX(9px)",
    },
  },
  "& .MuiSwitch-switchBase": {
    padding: 2,
    "&.Mui-checked": {
      transform: "translateX(12px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor:
          theme.palette.mode === "rgb(99, 91, 255)"
            ? "rgb(99, 91, 255)"
            : "rgb(99, 91, 255)",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
    width: 23,
    height: 23,
    borderRadius: 70,
    transition: theme.transitions.create(["width"], {
      duration: 200,
    }),
  },
  "& .MuiSwitch-track": {
    borderRadius: 20 / 2,
    opacity: 1,
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,.35)"
        : "rgba(0,0,0,.25)",
    boxSizing: "border-box",
  },
}));

function FundedNextChallenge() {
  return (
    <main className="fundednextchallenge">
      <h1 className="fundednextchallenge__title">
        Choose the Best FundedNext Challenge
      </h1>
      <section className="fundednextchallenge__tab">
        <ChallengeTabs />
      </section>
      <div className="fundednextchallenge__link">
        <a>Compare Our Challenges</a>
      </div>
      <section className="table">
        <ChallengeTable />
      </section>
      {/* <div style={{ marginLeft: "7rem" }}>
        <FormGroup>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography sx={{ fontWeight: "bold" }}>USD</Typography>
            <AntSwitch
              defaultChecked
              inputProps={{ "aria-label": "ant design" }}
            />
            <Typography sx={{ fontWeight: "bold" }}>EUR</Typography>
          </Stack>
        </FormGroup>
      </div> */}
    </main>
  );
}
export default FundedNextChallenge;
