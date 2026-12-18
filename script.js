// ---------- Settings ----------
// Backend address (run server.js locally to use it)
const BACKEND_URL = "http://localhost:3000/predict";

// ---------- Page elements ----------
const form = document.getElementById("predict-form");
const resultBox = document.getElementById("result");
const resultLabel = document.getElementById("result-label");
const resultScore = document.getElementById("result-score");
const resultTip = document.getElementById("result-tip");
const bar = document.getElementById("bar");

// Show slider values live
["product", "service", "delivery", "price"].forEach(function (id) {
  const slider = document.getElementById(id);
  const label = document.getElementById(id + "-val");
  slider.addEventListener("input", function () {
    label.textContent = slider.value;
  });
});

// ---------- Backup prediction ----------
// Same formula as server.js. Used when the backend is not running (e.g. GitHub Pages)
function backupPredict(data) {
  // Support time: 0 hours = 10 points, 48+ hours = 0 points
  const supportScore = Math.max(0, 10 - data.support / 4.8);

  let score =
    (data.product * 0.30 +
      data.service * 0.25 +
      data.delivery * 0.15 +
      data.price * 0.15 +
      supportScore * 0.15) * 10;

  if (data.problem === "unresolved") score -= 15;
  if (data.problem === "resolved") score -= 3;
  score = Math.max(0, Math.min(100, Math.round(score)));

  let label = "Dissatisfied 😞";
  if (score >= 75) label = "Satisfied 😊";
  else if (score >= 50) label = "Neutral 😐";

  // Find the weakest area for a tip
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

// ---------- Get prediction (backend first, backup if it fails) ----------
async function getPrediction(data) {
  try {
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await response.json();
  } catch (error) {
    return backupPredict(data);
  }
}

// ---------- Show result ----------
function showResult(result) {
  resultBox.classList.remove("hidden");
  resultLabel.textContent = result.label;
  resultScore.textContent = "Satisfaction score: " + result.score + "%";
  resultTip.textContent = result.tip;
  bar.style.width = result.score + "%";

  if (result.score >= 75) bar.style.background = "#2e9e4f";
  else if (result.score >= 50) bar.style.background = "#e8b11a";
  else bar.style.background = "#d9382f";
}

// ---------- Form submit ----------
form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const data = {
    product: Number(document.getElementById("product").value),
    service: Number(document.getElementById("service").value),
    delivery: Number(document.getElementById("delivery").value),
    price: Number(document.getElementById("price").value),
    support: Number(document.getElementById("support").value),
    problem: document.getElementById("problem").value
  };

  const result = await getPrediction(data);
  showResult(result);
});
