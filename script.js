// JavaScript version of the C++ program: same menu, same 6 rules, same ratings
const MIN_LENGTH = 8, GOOD_LENGTH = 12;
const LOG_KEY = "passwordLog";

// ---- the "log file": saved in the browser, only length, score, and rating ----
let log = [];
try { log = JSON.parse(localStorage.getItem(LOG_KEY)) || []; } catch (e) { log = []; }
function saveLog() { try { localStorage.setItem(LOG_KEY, JSON.stringify(log)); } catch (e) {} }

// ---- boolean rules (like hasUppercase, hasLowercase, hasDigit, hasSymbol) ----
const hasUppercase = pw => /[A-Z]/.test(pw);
const hasLowercase = pw => /[a-z]/.test(pw);
const hasDigit = pw => /[0-9]/.test(pw);
const hasSymbol = pw => /[^A-Za-z0-9\s]/.test(pw);

function calculateScore(pw) {
  let score = 0;
  if (pw.length >= MIN_LENGTH) score++;
  if (pw.length >= GOOD_LENGTH) score++;
  if (hasUppercase(pw)) score++;
  if (hasLowercase(pw)) score++;
  if (hasDigit(pw)) score++;
  if (hasSymbol(pw)) score++;
  return score;
}

function getRating(score) {
  if (score <= 2) return "Weak";
  else if (score <= 4) return "Medium";
  else return "Strong";
}

const yesNo = b => b ? '<span class="yes">Yes</span>' : '<span class="no">No</span>';

// ---- option 1: check a password ----
function checkPassword() {
  const pw = document.getElementById("pw").value;
  const out = document.getElementById("result");
  if (pw.length === 0) { out.innerHTML = "<p>You didn't enter anything.</p>"; return; }

  const score = calculateScore(pw);
  const rating = getRating(score);
  let html = "<h3>Results</h3>" +
    "<p>Length (" + pw.length + " characters): " + (pw.length >= MIN_LENGTH ? '<span class="yes">Good</span>' : '<span class="no">Too short (need 8+)</span>') + "<br>" +
    "Uppercase letter: " + yesNo(hasUppercase(pw)) + "<br>" +
    "Lowercase letter: " + yesNo(hasLowercase(pw)) + "<br>" +
    "Number: " + yesNo(hasDigit(pw)) + "<br>" +
    "Symbol: " + yesNo(hasSymbol(pw)) + "</p>" +
    "<p class='big'>Score: " + score + " out of 6<br>Rating: <span class='tag-" + rating.toLowerCase() + "'>" + rating + "</span></p>";

  if (score < 6) {
    html += "<p><strong>Tips to improve:</strong></p><ul>";
    if (pw.length < MIN_LENGTH) html += "<li>Use at least 8 characters</li>";
    else if (pw.length < GOOD_LENGTH) html += "<li>Use 12 or more characters for a bonus point</li>";
    if (!hasUppercase(pw)) html += "<li>Add an uppercase letter</li>";
    if (!hasLowercase(pw)) html += "<li>Add a lowercase letter</li>";
    if (!hasDigit(pw)) html += "<li>Add a number</li>";
    if (!hasSymbol(pw)) html += "<li>Add a symbol like ! @ # $</li>";
    html += "</ul>";
  }
  out.innerHTML = html;

  log.push({ length: pw.length, score: score, rating: rating }); // saveToLog
  saveLog();
}

// ---- option 2: view past results ----
function viewLog() {
  const out = document.getElementById("log");
  if (log.length === 0) { out.innerHTML = "<p>No past results yet. Check a password first!</p>"; return; }

  const ratingCounts = [0, 0, 0]; // index 0 = Weak, 1 = Medium, 2 = Strong
  let rows = "";
  for (let i = 0; i < log.length; i++) {
    rows += "<tr><td>" + log[i].length + "</td><td>" + log[i].score + "</td><td>" + log[i].rating + "</td></tr>";
    if (log[i].rating === "Weak") ratingCounts[0]++;
    else if (log[i].rating === "Medium") ratingCounts[1]++;
    else ratingCounts[2]++;
  }
  out.innerHTML = "<h3>Past Results</h3><table class='log'><tr><th>Length</th><th>Score</th><th>Rating</th></tr>" + rows + "</table>" +
    "<p>Total checked: " + log.length + "<br>Weak: " + ratingCounts[0] + " &nbsp; Medium: " + ratingCounts[1] + " &nbsp; Strong: " + ratingCounts[2] + "</p>";
}

// ---- the menu ----
function showOption(n) {
  for (let i = 1; i <= 3; i++) {
    document.getElementById("panel-" + i).hidden = (i !== n);
  }
  document.querySelectorAll(".menubtn").forEach(b => b.classList.toggle("active", b.dataset.opt == n));
  if (n === 2) viewLog();
}

document.querySelectorAll(".menubtn").forEach(b => b.addEventListener("click", () => showOption(Number(b.dataset.opt))));
document.getElementById("checkbtn").addEventListener("click", checkPassword);
document.getElementById("pw").addEventListener("keydown", e => { if (e.key === "Enter") checkPassword(); });
document.getElementById("clearbtn").addEventListener("click", () => { log = []; saveLog(); viewLog(); });
