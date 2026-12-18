// Simple beginner-level backend using Node.js + Express
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());          // allows the frontend to talk to this server
app.use(express.json());  // lets us read JSON sent from the frontend

// The prediction formula (a weighted average, not real machine learning)
function predictSatisfaction(data) {
  // Support time: 0 hours = 10 points, 48+ hours = 0 points
  const supportScore = Math.max(0, 10 - data.support / 4.8);

  let score =
    (data.product * 0.30 +
      data.service * 0.25 +
      data.delivery * 0.15 +
      data.price * 0.15 +
      supportScore * 0.15) * 10;

  // Penalty if the customer had a problem
  if (data.problem === "unresolved") score -= 15;
  if (data.problem === "resolved") score -= 3;

  score = Math.max(0, Math.min(100, Math.round(score)));

  // Decide the label
  let label = "Dissatisfied 😞";
  if (score >= 75) label = "Satisfied 😊";
  else if (score >= 50) label = "Neutral 😐";

  // Find the weakest area to give a tip
  const areas = {
    "product quality": data.product,
    "service quality": data.service,
    "delivery speed": data.delivery,
    "price value": data.price,
    "support response time": supportScore
  };
  let weakest = "product quality";
  for (const name in areas) {
    if (areas[name] < areas[weakest]) weakest = name;
  }

  let tip = "Tip: improving " + weakest + " will help the most.";
  if (score >= 75) tip = "Great! Keep up the good work, especially on " + weakest + ".";

  return { score: score, label: label, tip: tip };
}

// Test route
app.get("/", (req, res) => {
  res.send("Customer Satisfaction Predictor backend is running!");
});

// Main route: frontend sends the form data, we send back the prediction
app.post("/predict", (req, res) => {
  const data = {
    product: Number(req.body.product) || 5,
    service: Number(req.body.service) || 5,
    delivery: Number(req.body.delivery) || 5,
    price: Number(req.body.price) || 5,
    support: Number(req.body.support) || 0,
    problem: req.body.problem || "no"
  };
  res.json(predictSatisfaction(data));
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
