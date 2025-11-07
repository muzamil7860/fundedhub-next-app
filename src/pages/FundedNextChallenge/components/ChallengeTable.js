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
    border: 0,
  },
}));

function createData(name, calories, fat, carbs, protein, dollar, dollars) {
  return { name, calories, fat, carbs, protein, dollar, dollars };
}

const rows = [
  createData(
    "Profit Share From Challenge Phase",
    "15 % $225",
    "15% ($562.5)",
    "15% ($562.5)",
    "15% ($562.5)",
    "15% ($562.5)",
    "15% ($562.5)"
  ),
  createData(
    "Profit Target",
    "25%",
    "25%",
    "15% ($562.5)",
    "15% ($562.5)",
    "15% ($562.5)",
    "10%"
  ),
  createData(
    "Maximum Daily Loss",
    "5%",
    "5%",
    "5%",
    "5%",
    "5%",
    "15% ($562.5)"
  ),
  createData("Drawdown Type", "10%", "10%", " 67%", " 4.3%", "15", "15%"),
  createData(
    "Time Limit",
    "3$/Per Lot",
    "3$/Per Lot",
    "15%",
    "15%",
    "15%",
    "15%"
  ),
  createData(
    "Time Limit",
    "3$/Per Lot",
    "3$/Per Lot",
    "15%",
    "15%",
    "15%",
    "15%"
  ),
  createData(
    "Time Limit",
    "3$/Per Lot",
    "3$/Per Lot",
    "15%",
    "15%",
    "15%",
    "15%"
  ),
  createData(
    "Time Limit",
    "3$/Per Lot",
    "3$/Per Lot",
    "15%",
    "15%",
    "15%",
    "15%"
  ),
  createData(
    "Time Limit",
    <Button className="table__button">Start Challenge</Button>,
    <Button className="table__button">Start Challenge</Button>,
    <Button className="table__button">Start Challenge</Button>,
    <Button className="table__button">Start Challenge</Button>,
    <Button className="table__button">Start Challenge</Button>,
    <Button className="table__button">Start Challenge</Button>
  ),
];

export default function ChallengeTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell className="table__header">
              Dessert (100g serving)
            </StyledTableCell>
            <StyledTableCell align="right" className="table__header">
              Account Size
            </StyledTableCell>
            <StyledTableCell align="right" className="table__header">
              $6,000
            </StyledTableCell>
            <StyledTableCell align="right" className="table__header">
              $15,000
            </StyledTableCell>
            <StyledTableCell align="right" className="table__header">
              $25,000
            </StyledTableCell>
            <StyledTableCell align="right" className="table__header">
              $50,000
            </StyledTableCell>
            <StyledTableCell align="right" className="table__header">
              $10,000
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <StyledTableRow key={row.name}>
              <StyledTableCell
                component="th"
                scope="row"
                className="table__data"
              >
                {row.name}
              </StyledTableCell>
              <StyledTableCell align="center" className="table__data">
                {row.calories}
              </StyledTableCell>
              <StyledTableCell align="center" className="table__data">
                {row.fat}
              </StyledTableCell>
              <StyledTableCell align="center" className="table__data">
                {row.carbs}
              </StyledTableCell>
              <StyledTableCell align="center" className="table__data">
                {row.protein}
              </StyledTableCell>
              <StyledTableCell align="center" className="table__data">
                {row.dollar}
              </StyledTableCell>
              <StyledTableCell align="center" className="table__data">
                {row.dollars}
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
