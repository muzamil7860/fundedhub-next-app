import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { useState } from "react";
import StellarTab from "./StellarTab";
import Evaluation from "./Evaluation";
import Express from "./Express";
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function ChallengeTabs() {
  const [value, setValue] = React.useState(0);
  const [style, setStyle] = useState({
    About: {
      backgroundColor: "rgb(226,225,255)",
      borderRadius: "50px",
      border: "1px solid white",
      color: "#1976d2",
      fontWeight: "bold",
    },
    Services: {
      backgroundColor: "",
      color: "",
      borderRadius: "",
      width: "",
      border: "",
      color: "black",
      fontWeight: "bold",
    },
    Reviews: {
      backgroundColor: "",
      color: "",
      borderRadius: "",
      width: "",
      border: "",
      color: "black",
      fontWeight: "bold",
    },
  });
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleSubmit = (type) => {
    if (type === "About" || type === "Services" || type === "Reviews") {
      setStyle((prevState) => ({
        prevState,
        [type]: {
          backgroundColor: "rgb(226,225,255)",
          borderRadius: "50px",
          border: "1px solid white",
          color: "#1976d2",
          fontWeight: "bold",
        },
      }));
    }
  };

  return (
    <Box className="tab__mainconatiner"
    >
      <Box
        sx={{
          border: 1,
          borderColor: "#e5f3dc",
          background: "#e5f3dc",
          borderRadius: "50px",
          marginTop: "0.5rem",
        }}
        className="tab__mainconatiner"
      >
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          indicatorColor="transparent"
          sx={{width:"550px"}}
          className="tab__mainconatiner__tab"
        >
          <Tab
            label="Stellar Challenge"
            {...a11yProps(0)}
            style={{
              ...style.About,
            }}
            onClick={() => handleSubmit("About")}
            className="service__tab"
          />
          <Tab
            label="Evaluation"
            {...a11yProps(1)}
            style={{
              ...style.Services,
              width: "33.3%",
            }}
            onClick={() => handleSubmit("Services")}
            className="review__tab"
          />
          <Tab
            label="Express"
            {...a11yProps(2)}
            style={{
              ...style.Reviews,
              width: "31.9%",
            }}
            onClick={() => handleSubmit("Reviews")}
            className="portfolio__tab"
          />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <StellarTab />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Evaluation />
      </TabPanel>
      <TabPanel  value={value} index={2}>
        <Express />
      </TabPanel>
    </Box>
  );
}
