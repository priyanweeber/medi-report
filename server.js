const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const medicines = [
  {
    name: "Paracetamol",
    description: "Used for fever and pain relief",
    price: 20,
    image: "https://via.placeholder.com/150"
  },
  {
    name: "Dolo 650",
    description: "Effective for body pain",
    price: 30,
    image: "https://via.placeholder.com/150"
  },
  {
    name: "Crocin",
    description: "Cold & fever relief",
    price: 25,
    image: "https://via.placeholder.com/150"
  }
];

app.get("/medicines", (req, res) => {
  res.json(medicines);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors()); // ✅ VERY IMPORTANT

app.get("/medicines", (req, res) => {
  res.json([
    { name: "Paracetamol", price: 20, image: "" },
    { name: "Dolo 650", price: 30, image: "" }
  ]);
});

app.listen(5000, () => console.log("Server running"));