// JavaScript version of the C++ scoring rules (same 6 rules, same ratings)
const MIN_LENGTH = 8, GOOD_LENGTH = 12;
const rules = [
  ["At least 8 characters", pw => pw.length >= MIN_LENGTH],
  ["12 or more characters", pw => pw.length >= GOOD_LENGTH],
  ["Uppercase letter", pw => /[A-Z]/.test(pw)],
  ["Lowercase letter", pw => /[a-z]/.test(pw)],
  ["Number", pw => /[0-9]/.test(pw)],
  ["Symbol", pw => /[^A-Za-z0-9\s]/.test(pw)]
];

function getRating(score) {
  if (score <= 2) return "Weak";
  if (score <= 4) return "Medium";
  return "Strong";
}

function update() {
  const pw = document.getElementById("pw").value;
  const results = rules.map(r => r[1](pw));
  const score = results.filter(Boolean).length;
  const rating = getRating(score);
  document.getElementById("score").textContent = "Score: " + score + " / 6 \u2014 " + rating;
  const fill = document.getElementById("fill");
  fill.style.width = (score / 6 * 100) + "%";
  fill.style.background = rating === "Weak" ? "#e03131" : rating === "Medium" ? "#f08c00" : "#2b8a3e";
  document.getElementById("checks").innerHTML = rules.map((r, i) =>
    '<li class="' + (results[i] ? "ok" : "") + '">' + (results[i] ? "\u2714 " : "\u2716 ") + r[0] + "</li>").join("");
}

document.getElementById("pw").addEventListener("input", update);
update();
