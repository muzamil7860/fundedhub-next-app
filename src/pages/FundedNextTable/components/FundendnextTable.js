import * as React from "react";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Button } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 1,
  },
}));

function createData(name, calories, fat, carbs) {
  return { name, calories, fat, carbs };
}

const rows = [
  createData(
    "Profit Share From Challenge Phase",
    "15 % $225",
    "15% ($562.5)",
    "15% ($562.5)"
  ),
  createData("FundedNext Account Profit Share", "25%", "25%", "15% ($562.5)"),
  createData("Profit Target", "5%", "5%", "5%"),
  createData("Drawdown", "5%", "5%", "5%"),
  createData(
    "Account Reset Option",
    <DoneIcon sx={{ color: "green" }} />,
    <CloseIcon sx={{ color: "red" }} />,
    <DoneIcon sx={{ color: "green" }} />
  ),
  createData(
    "One Step Challenge",
    <DoneIcon sx={{ color: "green" }} />,
    <CloseIcon sx={{ color: "red" }} />,
    <DoneIcon sx={{ color: "green" }} />
  ),
  createData(
    "Free Competitions",
    <DoneIcon sx={{ color: "green" }} />,
    <CloseIcon sx={{ color: "red" }} />,
    <DoneIcon sx={{ color: "green" }} />
  ),
  createData("Global Meetup", "4 Countries", "0", "0"),
  createData("Jurisdiction", "UAE", "Czech Republic", "USA"),
  createData("Lowest Package with Price", "6K/$49", "10K/$169	", "5K/$65"),
];

export default function FundednextTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 800 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell
              className="fundednexttable__header"
            >
              Variables{" "}
            </StyledTableCell>
            <StyledTableCell
              align="right"
              className="fundednexttable__header"

            >
              <img
                src={require("../../../assets/Images/fn-comparision-logo.png")}
                style={{ width: "50%" }}
              />
            </StyledTableCell>
            <StyledTableCell
              align="right"
              className="fundednexttable__header"
            >
              <img
                src={require("../../../assets/Images/ftmo.png")}
                style={{ width: "50%" }}
              />
            </StyledTableCell>
            <StyledTableCell
              align="right"
              className="fundednexttable__header"
            >
              <img
                src={require("../../../assets/Images/funded-trader-comparsion-logo-2.png")}
                style={{ width: "50%" }}
              />
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <StyledTableRow key={row.name}>
              <StyledTableCell
                component="th"
                scope="row"
                sx={{
                  fontWeight: "700 !important",
                  fontSize: "1.1rem !important",
                  color: "rgb(78 85 255) !important",
                }}
                className="fundednexttable__data"
              >
                {row.name}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  fontSize: "13px !important",
                  color: "rgb(41 45 52) !important",
                }}
              >
                {row.calories}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  fontSize: "13px !important",
                  color: "rgb(41 45 52) !important",
                }}
              >
                {row.fat}
              </StyledTableCell>
              <StyledTableCell
                align="center"
                sx={{
                  fontWeight: "bold",
                  fontSize: "13px !important",
                  color: "rgb(41 45 52) !important",
                }}
              >
                {row.carbs}
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
