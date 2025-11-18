const express = require("express");
const cors = require("cors");
const XLSX = require("xlsx");
const fs = require("fs");

const app = express();
app.use(express.json()); // modern replacement for body-parser
app.use(cors());

const FILE_PATH = "donations.xlsx";

// Load or create Excel file
function loadWorkbook() {
  if (fs.existsSync(FILE_PATH)) {
    return XLSX.readFile(FILE_PATH);
  } else {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet([]);
    XLSX.utils.book_append_sheet(wb, ws, "Donations");
    XLSX.writeFile(wb, FILE_PATH);
    return wb;
  }
}

// GET all donations
app.get("/donations", (req, res) => {
  const wb = loadWorkbook();
  const ws = wb.Sheets["Donations"];
  const data = XLSX.utils.sheet_to_json(ws);
  res.json(data);
});

// POST a donation
app.post("/donations", (req, res) => {
  const donation = {
    servings: Number(req.body.servings),
    foodType: req.body.foodType,
    pickupTime: req.body.pickupTime,
    status: "Active"
  };

  console.log("Received donation:", donation); // DEBUG

  const wb = loadWorkbook();
  const ws = wb.Sheets["Donations"];
  const data = XLSX.utils.sheet_to_json(ws);

  data.push(donation);
  const newWs = XLSX.utils.json_to_sheet(data);
  wb.Sheets["Donations"] = newWs;
  XLSX.writeFile(wb, FILE_PATH);

  res.json({ message: "Donation saved!", donation });
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
