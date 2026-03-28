document.addEventListener("DOMContentLoaded", () => {

  if (typeof scenarios === "undefined" || !Array.isArray(scenarios)) {
    console.error("Scenarios not loaded. Check data.js import order.");
    return;
  }

  let currentScenario = Number(localStorage.getItem("finlitScenario")) || 0;
  let score = Number(localStorage.getItem("finlitScore")) || 0;
  let sessionEnded = false;

  const titleEl = document.getElementById("title");
  const contextEl = document.getElementById("context");
  const choicesEl = document.getElementById("choices");
  const outcomeEl = document.getElementById("outcome");
  const insightEl = document.getElementById("insight");
  const tipEl = document.getElementById("tip");
  const nextBtn = document.getElementById("next");
  const scoreEl = document.getElementById("score");
  const restartBtn = document.getElementById("restart");
  const progressBar = document.getElementById("progress-bar");
  const scenarioCounter = document.getElementById("scenario-counter");
  const startBtn = document.getElementById("startBtn");

  function animateIn() {
    [titleEl, contextEl, choicesEl].forEach(el => {
      el.classList.remove("show");
      setTimeout(() => el.classList.add("show"), 30);
    });
  }

  function updateProgress() {
    const percent = (currentScenario / scenarios.length) * 100;
    progressBar.style.width = percent + "%";
    scenarioCounter.textContent = `Scenario ${currentScenario + 1} of ${scenarios.length}`;
  }


  function loadScenario() {
    if (sessionEnded) return;

    restartBtn.style.display = "none";

    const scenario = scenarios[currentScenario];
    if (!scenario) {
      showSummary();
      return;
    }

    titleEl.textContent = scenario.title;
    contextEl.textContent = scenario.context;

    choicesEl.innerHTML = "";
    outcomeEl.textContent = "";
    insightEl.textContent = "";
    tipEl.textContent = "";
    nextBtn.style.display = "none";

    updateProgress();

    scenario.choices.forEach(choice => {
      const btn = document.createElement("button");
      btn.textContent = choice.text;
      btn.onclick = () => handleChoice(choice);
      choicesEl.appendChild(btn);
    });

    animateIn();
  }

  function handleChoice(choice) {
    score += choice.score;
    scoreEl.textContent = score;

    localStorage.setItem("finlitScore", score);
    localStorage.setItem("finlitScenario", currentScenario);

    outcomeEl.textContent = "Outcome: " + choice.outcome;
    insightEl.textContent = "Economic Insight: " + choice.insight;
    tipEl.textContent = "Life Tip: " + choice.tip;

    nextBtn.style.display = "block";
  }

  function nextScenario() {
    currentScenario++;
    localStorage.setItem("finlitScenario", currentScenario);

    if (currentScenario < scenarios.length) {
      loadScenario();
    } else {
      showSummary();
    }
  }

  function showSummary() {
    sessionEnded = true;

    progressBar.style.width = "100%";
    scenarioCounter.textContent = "Session Complete";

    titleEl.textContent = "Financial Health Summary";
    choicesEl.innerHTML = "";
    outcomeEl.textContent = "";
    insightEl.textContent = "";
    tipEl.textContent = "";
    nextBtn.style.display = "none";

    let message = "";
    let advice = "";

    if (score >= 15) {
      message = "You demonstrate strong financial discipline.";
      advice = "You budget wisely, understand inflation, and avoid risky debt. Continue saving consistently and explore safe investments.";
    } else if (score >= 5) {
      message = "You show moderate financial awareness.";
      advice = "You understand basic financial concepts but need more consistency. Focus on budgeting and avoiding unnecessary borrowing.";
    } else {
      message = "Your financial decisions expose you to high risk.";
      advice = "You need stronger budgeting habits and better understanding of debt. Start small, track spending, and prioritize savings.";
    }

    contextEl.innerHTML = `
      <p><strong>Final Score:</strong> ${score}</p>
      <p><strong>Assessment:</strong> ${message}</p>
      <p><strong>Advice:</strong> ${advice}</p>
    `;

    restartBtn.style.display = "block";
    animateIn();
  }

  function restartSession() {
    localStorage.clear();
    currentScenario = 0;
    score = 0;
    sessionEnded = false;

    scoreEl.textContent = score;
    restartBtn.style.display = "none";

    loadScenario();
  }

  // expose for HTML buttons
  window.nextScenario = nextScenario;
  window.restartSession = restartSession;

  function startSession() {
  startBtn.style.display = "none";
  loadScenario();
}


if (currentScenario >= scenarios.length) {
  showSummary();
  } else {
    loadScenario();
  }

  startBtn.onclick = startSession;
});

