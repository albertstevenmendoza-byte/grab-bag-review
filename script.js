/* ============================================================
   Stats Grab Bag — game logic
   Ticket order below matches the printed "Stats Review — Grab
   Bag Edition" handout, so ticket numbers line up either way.
   ============================================================ */

const TICKETS = [
  { id: 1, q: "A friend tells you, “Removing an outlier always makes the standard deviation go down.” Test that with an example — is it actually always true?", a: "Usually true, since a big outlier contributes a large squared deviation — but it's not a guaranteed law. Test with real numbers; the size of the drop depends on how extreme the outlier was." },
  { id: 2, q: "A box plot shows Q1 = 20, median = 35, Q3 = 42, and there's a point way out past the upper whisker. What is that point, and how do you know?", a: "It's an outlier — a value beyond the upper fence (Q3 + 1.5×IQR), which is why it's plotted separately instead of at the end of the whisker." },
  { id: 3, q: "How do you find Q1 and Q3 once your data's in order?", a: "Split the ordered data into two halves (skip the median itself if n is odd). Q1 = median of the lower half. Q3 = median of the upper half." },
  { id: 4, q: "Walk through the steps for finding a sample's variance, starting from raw data.", a: "1) Find the sample mean. 2) Subtract the mean from each value. 3) Square each deviation. 4) Add up all the squared deviations. 5) Divide by (n − 1)." },
  { id: 5, q: "Find the IQR for: 45, 12, 38, 27, 19, 33, 8, 41", a: "Ordered: 8, 12, 19, 27, 33, 38, 41, 45 → Q1 = 15.5, Q3 = 39.5 → IQR = 24" },
  { id: 6, q: "A data set has a big standard deviation but a small IQR. How is that possible?", a: "Usually an extreme outlier — it inflates SD (which uses every value) but doesn't touch the IQR (which only looks at the middle 50%)." },
  { id: 7, q: "Build a 9-value data set with this 5-number summary: Min = 8, Q1 = 15, Q2 = 22, Q3 = 30, Max = 40. Then throw in one more value that would count as an outlier — prove it with the fence math.", a: "Example: 8, 13, 17, 19, 22, 25, 28, 32, 40 matches the summary (Q1 = 15, Q3 = 30). IQR = 15, so the upper fence = 30 + 1.5(15) = 52.5. Adding a 10th value like 70 (> 52.5) creates a true outlier." },
  { id: 8, q: "What's the actual difference between doing stats on a whole population vs. just a sample?", a: "A population is every member of the group you care about. A sample is a subset used to estimate the population. Sample math (n − 1) accounts for the extra uncertainty of not having everyone." },
  { id: 9, q: "Find the range for: 102, 87, 95, 110, 76, 99, 120, 84", a: "Max (120) − Min (76) = 44" },
  { id: 10, q: "In your own words, what is standard deviation even measuring?", a: "The typical distance each data point is from the mean — basically, how spread out the data is." },
  { id: 11, q: "List the five parts of a 5-number summary, smallest to biggest.", a: "Min, Q1, Median (Q2), Q3, Max — in that order." },
  { id: 12, q: "Find the 5-number summary for this set: 3, 15, 9, 21, 6, 12, 18, 24, 10", a: "Ordered: 3, 6, 9, 10, 12, 15, 18, 21, 24 → Min = 3, Q1 = 7.5, Median = 12, Q3 = 19.5, Max = 24" },
  { id: 13, q: "A sample of test scores: 78, 85, 90, 72, 88, 95. Find the sample variance.", a: "Mean ≈ 84.67. Sum of squared deviations ≈ 351.33 → s² = 351.33/5 ≈ 70.27" },
  { id: 14, q: "How are variance and standard deviation related — how do you go from one to the other?", a: "Variance = (standard deviation)². SD is in the same units as the data; variance is in squared units." },
  { id: 15, q: "Make your own 10-value data set, then find its whole stat profile: mean, 5-number summary, IQR, range, population standard deviation, and population variance.", a: "Example: 4, 6, 7, 8, 9, 10, 11, 12, 13, 14 → Mean = 9.4, Min = 4, Q1 = 7, Median = 9.5, Q3 = 12, Max = 14, Range = 10, IQR = 5, Population Variance = 9.24, Population SD ≈ 3.04." },
  { id: 16, q: "Make up a real-world scenario (sports, business, whatever) with at least 6 data points, and write a question that requires finding the sample variance.", a: "Answers will vary — e.g., “A barista's drinks made per hour, sampled from a larger shift history: 22, 18, 25, 30, 15, 27 — find the sample variance.” Just make sure it's framed as a sample, not a full population." },
  { id: 17, q: "What's the formula for sample variance?", a: "s² = Σ(x − x̄)² / (n − 1)" },
  { id: 18, q: "If a data set has a few extreme outliers, is standard deviation or IQR the better way to measure spread? Why?", a: "IQR — it's resistant to outliers since it only looks at the middle 50%, while SD uses every value (including the extremes) and can get pulled around by them." },
  { id: 19, q: "Build a 7-value data set where the standard deviation is exactly 0 — and explain how you know without even calculating.", a: "Any 7 identical values, e.g., 5, 5, 5, 5, 5, 5, 5. Since every value equals the mean, every deviation is 0 — no calculation needed." },
  { id: 20, q: "Design an 8-value data set where the IQR is exactly 10 and there's exactly one true outlier. Prove both conditions.", a: "Example: 10, 13, 17, 19, 21, 23, 27, 55 → Q1 = 15, Q3 = 25, IQR = 10 (fences: 0 and 40). Only 55 is beyond the upper fence — exactly one outlier." },
  { id: 21, q: "Come up with two 5-value data sets that have the exact same mean but pretty different standard deviations. Show the math to prove it.", a: "Set 1: 8, 9, 10, 11, 12 → mean = 10, SD ≈ 1.41. Set 2: 2, 6, 10, 14, 18 → mean = 10, SD ≈ 5.66. Same center, very different spread." },
  { id: 22, q: "Look at this data: 10, 12, 13, 15, 16, 17, 19, 85. Any outliers in here? Use the fence method and explain.", a: "Yes — Q1 = 12.5, Q3 = 18, IQR = 5.5 → upper fence = 26.25. Since 85 > 26.25, it's an outlier." },
  { id: 23, q: "Find the population variance for: 5, 7, 9, 11, 13", a: "Mean = 9. Deviations: −4, −2, 0, 2, 4 → squared sum = 40 → σ² = 40/5 = 8" },
  { id: 24, q: "What does a small IQR say about a data set compared to a big one?", a: "A small IQR means the middle 50% is tightly clustered near the median (low variability). A large IQR means it's more spread out." },
  { id: 25, q: "If you add 10 to every value in a data set, what happens to the mean? What happens to the standard deviation? Why are those effects different?", a: "The mean increases by 10. The standard deviation stays exactly the same, because shifting every value equally doesn't change how spread out they are from each other." },
  { id: 26, q: "Find the upper and lower fences for: 20, 22, 24, 25, 27, 29, 31, 60", a: "Ordered: 20, 22, 24, 25, 27, 29, 31, 60 → Q1 = 23, Q3 = 30, IQR = 7 → Lower fence = 12.5, Upper fence = 40.5" },
  { id: 27, q: "Why does an outlier mess with the range more than it messes with the IQR?", a: "Range only uses the min and max, so one extreme value changes it directly. IQR comes from the middle of the data (Q1, Q3), so it barely notices a single extreme value." },
  { id: 28, q: "What are the formulas for the lower and upper fences (the outlier boundaries)?", a: "Lower fence = Q1 − 1.5 × IQR      Upper fence = Q3 + 1.5 × IQR" },
  { id: 29, q: "In your own words, what do Q1 and Q3 actually tell you?", a: "Q1 is the point below which 25% of the data falls; Q3 is the point below which 75% falls. Together with the median, they mark the middle 50% of the data." },
  { id: 30, q: "Six coworkers' commute times (minutes): 15, 22, 18, 30, 25, 20. This is a sample — find the standard deviation.", a: "Mean ≈ 21.67. Sum of squared deviations ≈ 141.33 → sample variance = 141.33/5 ≈ 28.27 → s ≈ 5.32" },
  { id: 31, q: "Make two small data sets — one you'd treat as a full population, one as a sample — and explain which standard deviation formula fits each and why.", a: "Answers will vary — e.g., population: “ages of all 5 employees in a small office” (use ÷N, since it's everyone). Sample: “weights of 5 apples randomly picked from a huge orchard” (use ÷(n−1), since it's a subset)." },
  { id: 32, q: "Someone found Q1 and Q3 for 3, 7, 8, 10, 12, 15, 20 by just using the min and max instead of the medians of each half. What'd they do wrong, and what's the real IQR?", a: "They mixed up Q1/Q3 with min/max (that's actually just the range). Correct: Median = 10, Q1 = 7, Q3 = 15 → IQR = 15 − 7 = 8" },
  { id: 33, q: "You've got 5 data points from a huge population. Why's it better to use the (n − 1) sample formula instead of the population one here?", a: "With only 5 points, using ÷n instead of ÷(n−1) would underestimate the true population variability, since the sample mean sits closer to its own points than the real population mean would. Dividing by (n−1) corrects for that." },
  { id: 34, q: "What's the formula for population variance?", a: "σ² = Σ(x − μ)² / N" },
  { id: 35, q: "What's the formula for IQR?", a: "IQR = Q3 − Q1" },
  { id: 36, q: "What's the population standard deviation formula, and what does each symbol stand for?", a: "σ = √( Σ(xᵢ − μ)² / N )  →  N = population size, xᵢ = each data point, μ = population mean" },
  { id: 37, q: "A factory's daily output over two weeks: Week 1 has a standard deviation of 45, Week 2 has a standard deviation of 6. Which week was more consistent, and what's the risk with the less consistent one?", a: "Week 2 (SD = 6) was far more consistent. Week 1's SD of 45 means output swung wildly day to day, which makes staffing and planning much riskier." },
  { id: 38, q: "True or false: “A standard deviation of 0 means every value in the set is identical.” Explain your answer.", a: "True. If every value equals the mean, every deviation is 0, so SD comes out to exactly 0. That's the only way to get SD = 0." },
  { id: 39, q: "Two histograms have the same mean but different standard deviations. How would their shapes be different, and why?", a: "The smaller-SD histogram would be tall and narrow, clustered near the mean. The larger-SD one would be shorter and wider, spread further from the mean." },
  { id: 40, q: "A weather station's month of temps has a big range but a small IQR. What does that actually tell you about how many days were “weird”?", a: "It suggests only a handful of days were extreme (driving up the range), while most days were tightly clustered together (small IQR) — a few outliers, not a generally unpredictable month." },
  { id: 41, q: "Find the mean, median, mode, and range for: 6, 9, 6, 12, 15, 6, 18, 9", a: "Ordered: 6, 6, 6, 9, 9, 12, 15, 18 → Mean = 81/8 = 10.125, Median = 9, Mode = 6, Range = 12" },
  { id: 42, q: "Why do we use the median (not the mean) to find Q1 and Q3?", a: "The median (and Q1/Q3) resist being pulled by outliers or skew, giving a stable split point. The mean would get dragged by extreme values." },
  { id: 43, q: "Five runners finished a race in these times (seconds): 8, 10, 12, 14, 16. Find the population standard deviation.", a: "Mean = 12. Deviations: −4, −2, 0, 2, 4 → squared: 16, 4, 0, 4, 16 → sum = 40 → variance = 40/5 = 8 → σ = √8 ≈ 2.83" },
  { id: 44, q: "Build a 6-value data set where the mean is misleading because of one extreme outlier. Show the mean, show the median, and say which one actually represents the data better.", a: "Example: 20, 22, 23, 24, 25, 200 → mean ≈ 52.33, median = 23.5. The median represents the data much better since the mean gets dragged way up by the one outlier (200)." },
  { id: 45, q: "Set X has a standard deviation of 2.1. Set Y has a standard deviation of 9.6. Same mean for both. What does that tell you about how they're different?", a: "Set Y is far more spread out / more variable than Set X, even though they're centered at the same mean." },
  { id: 46, q: "Why do we divide by (n − 1) instead of n for sample standard deviation?", a: "Dividing by (n − 1) corrects for the bias of using a sample mean instead of the true population mean — it gives a better, less biased estimate of spread." },
  { id: 47, q: "What's the sample standard deviation formula, and what does each symbol stand for?", a: "s = √( Σ(xᵢ − x̄)² / (n − 1) )  →  n = sample size, xᵢ = each data point, x̄ = sample mean" },
  { id: 48, q: "Take this data set: 4, 6, 7, 9, 10, 11, 12, 14, 50. Is 50 an outlier? Use the fence method and show your work.", a: "Q1 = 6.5, Q3 = 13, IQR = 6.5 → Upper fence = 13 + 1.5(6.5) = 22.75. Since 50 > 22.75, yes — 50 is an outlier." },
  { id: 49, q: "Someone says “variance and standard deviation basically tell you the same thing, so it doesn't matter which one you use.” Are they right? Give at least one reason they're not totally interchangeable (hint: think about units).", a: "Not quite interchangeable — variance is in squared units (hard to interpret directly), while SD is back in the original units, which is why SD is usually the one people actually report and compare." },
  { id: 50, q: "Set A has a range of 50 but an IQR of 8. Set B has a range of 50 and an IQR of 35. Which one's probably more clustered around the middle? Why?", a: "Set A — its small IQR (8) means the middle 50% is tightly clustered, even though the full range is the same as Set B's (which has more overall spread even in the middle)." },
];

const TOTAL = TICKETS.length;
const TIMER_SECONDS = 180;
const STORAGE_KEY = "grabbag_used_v1";
const SOUND_KEY = "grabbag_sound_v1";

let usedIds = loadUsed();
let soundOn = localStorage.getItem(SOUND_KEY) !== "off";

let currentId = null;
let remaining = TIMER_SECONDS;
let timerInterval = null;
let timerRunning = false;
let revealed = false;

// ---------- DOM refs ----------
const grid = document.getElementById("grid");
const progressFill = document.getElementById("progressFill");
const progressLabel = document.getElementById("progressLabel");
const allDoneBanner = document.getElementById("allDoneBanner");
const drawBtn = document.getElementById("drawBtn");
const soundBtn = document.getElementById("soundBtn");
const resetBtn = document.getElementById("resetBtn");

const modalBackdrop = document.getElementById("modalBackdrop");
const modalNumber = document.getElementById("modalNumber");
const modalQuestion = document.getElementById("modalQuestion");
const modalClose = document.getElementById("modalClose");
const timerDisplay = document.getElementById("timerDisplay");
const timerToggle = document.getElementById("timerToggle");
const timerSkip = document.getElementById("timerSkip");
const revealBtn = document.getElementById("revealBtn");
const answerSection = document.getElementById("answerSection");
const answerText = document.getElementById("answerText");

// ---------- Storage helpers ----------
function loadUsed() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch (e) {
    return new Set();
  }
}
function saveUsed() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...usedIds]));
  } catch (e) { /* ignore */ }
}

// ---------- Rendering ----------
function renderGrid() {
  grid.innerHTML = "";
  TICKETS.forEach((ticket) => {
    const btn = document.createElement("button");
    btn.className = "ticket" + (usedIds.has(ticket.id) ? " used" : "");
    btn.dataset.id = ticket.id;
    btn.setAttribute("aria-label", usedIds.has(ticket.id) ? `Ticket ${ticket.id}, already drawn` : `Ticket ${ticket.id}`);
    if (!usedIds.has(ticket.id)) {
      btn.textContent = ticket.id;
      btn.addEventListener("click", () => openModal(ticket.id));
    }
    grid.appendChild(btn);
  });
  updateProgress();
}

function updateProgress() {
  const doneCount = usedIds.size;
  const leftCount = TOTAL - doneCount;
  progressFill.style.width = (doneCount / TOTAL) * 100 + "%";
  progressLabel.textContent = leftCount > 0
    ? `${leftCount} ticket${leftCount === 1 ? "" : "s"} left in the bag`
    : `All ${TOTAL} tickets drawn`;
  allDoneBanner.hidden = leftCount > 0;
  drawBtn.disabled = leftCount === 0;
}

function markTileUsed(id) {
  const tile = grid.querySelector(`.ticket[data-id="${id}"]`);
  if (tile) {
    tile.classList.add("used");
    tile.textContent = "";
    tile.replaceWith(tile.cloneNode(true)); // strip old click listener
  }
  updateProgress();
}

// ---------- Modal / question flow ----------
function openModal(id) {
  const ticket = TICKETS.find((t) => t.id === id);
  if (!ticket) return;

  currentId = id;
  revealed = false;

  modalNumber.textContent = id;
  modalQuestion.textContent = ticket.q;
  answerText.textContent = ticket.a;
  answerSection.hidden = true;

  revealBtn.textContent = "Show the Answer";
  revealBtn.classList.remove("done-state");
  revealBtn.disabled = true;

  modalBackdrop.hidden = false;
  requestAnimationFrame(() => modalBackdrop.classList.add("open"));

  startTimer();
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  setTimeout(() => { modalBackdrop.hidden = true; }, 150);
  stopTimer();
  currentId = null;
}

// ---------- Timer ----------
function startTimer() {
  stopTimer();
  remaining = TIMER_SECONDS;
  timerRunning = true;
  timerToggle.textContent = "Pause";
  timerToggle.disabled = false;
  timerSkip.disabled = false;
  updateTimerDisplay();
  timerInterval = setInterval(tick, 1000);
}

function tick() {
  remaining -= 1;
  if (remaining <= 0) {
    remaining = 0;
    updateTimerDisplay();
    finishTimer();
    return;
  }
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  timerDisplay.textContent = `${m}:${s.toString().padStart(2, "0")}`;

  timerDisplay.classList.remove("warn", "critical", "done");
  if (remaining === 0) {
    timerDisplay.classList.add("done");
  } else if (remaining <= 30) {
    timerDisplay.classList.add("critical");
  } else if (remaining <= 60) {
    timerDisplay.classList.add("warn");
  }
}

function finishTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;
  timerDisplay.textContent = "Time's up!";
  timerDisplay.classList.add("done");
  revealBtn.disabled = false;
  timerToggle.disabled = true;
  timerSkip.disabled = true;
  playChime();
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

timerToggle.addEventListener("click", () => {
  if (!timerInterval && remaining > 0 && !timerRunning) {
    // resume
    timerRunning = true;
    timerToggle.textContent = "Pause";
    timerInterval = setInterval(tick, 1000);
  } else if (timerInterval) {
    // pause
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    timerToggle.textContent = "Resume";
  }
});

timerSkip.addEventListener("click", () => {
  if (remaining > 0) {
    remaining = 0;
    updateTimerDisplay();
    finishTimer();
  }
});

// ---------- Reveal / done ----------
revealBtn.addEventListener("click", () => {
  if (revealBtn.disabled) return;

  if (!revealed) {
    revealed = true;
    answerSection.hidden = false;
    revealBtn.textContent = "Done \u2014 Back to the Bag";
    revealBtn.classList.add("done-state");

    if (currentId !== null && !usedIds.has(currentId)) {
      usedIds.add(currentId);
      saveUsed();
      markTileUsed(currentId);
    }
  } else {
    closeModal();
  }
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalBackdrop.hidden) closeModal();
});

// ---------- Draw a ticket ----------
drawBtn.addEventListener("click", () => {
  const remainingIds = TICKETS.map((t) => t.id).filter((id) => !usedIds.has(id));
  if (remainingIds.length === 0) return;

  drawBtn.disabled = true;
  drawBtn.classList.add("shaking");

  const tiles = [...grid.querySelectorAll(".ticket:not(.used)")];
  let flickCount = 0;
  const flickTotal = 14;
  const flickInterval = setInterval(() => {
    tiles.forEach((t) => t.classList.remove("flicker"));
    const randomTile = tiles[Math.floor(Math.random() * tiles.length)];
    if (randomTile) randomTile.classList.add("flicker");
    flickCount++;
    if (flickCount >= flickTotal) {
      clearInterval(flickInterval);
      tiles.forEach((t) => t.classList.remove("flicker"));
      drawBtn.classList.remove("shaking");
      drawBtn.disabled = false;
      const chosen = remainingIds[Math.floor(Math.random() * remainingIds.length)];
      openModal(chosen);
    }
  }, 70);
});

// ---------- Reset ----------
resetBtn.addEventListener("click", () => {
  const ok = window.confirm("Reset the bag and put all 50 tickets back in?");
  if (!ok) return;
  usedIds = new Set();
  saveUsed();
  renderGrid();
});

// ---------- Sound ----------
function updateSoundBtn() {
  soundBtn.textContent = soundOn ? "\u{1F50A}" : "\u{1F507}";
  soundBtn.classList.toggle("muted", !soundOn);
}
soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  localStorage.setItem(SOUND_KEY, soundOn ? "on" : "off");
  updateSoundBtn();
});

function playChime() {
  if (!soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [880, 1108.73];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.15, ctx.currentTime + i * 0.12 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.12 + 0.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.4);
    });
  } catch (e) { /* audio not available, ignore */ }
}

// ---------- Init ----------
renderGrid();
updateSoundBtn();
